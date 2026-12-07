-- Compound Awesome Co. — Initial Production Schema & Strict RLS
-- Run via Supabase CLI: supabase db push

create extension if not exists "pgcrypto";

-- ==========================================
-- 1. IDENTITY & ROLE-BASED ACCESS CONTROL
-- ==========================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'customer')),
  granted_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home',
  recipient_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'India',
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- Security-definer helper: zero-trust admin check
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

-- One-time initial owner bootstrap (locks automatically once 1 admin exists)
create or replace function public.bootstrap_initial_owner(target_email text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  existing_admins int;
  target_uid uuid;
begin
  select count(*) into existing_admins from public.user_roles where role = 'admin';
  if existing_admins > 0 then
    raise exception 'Owner bootstrap is locked: an admin already exists.';
  end if;

  select id into target_uid from auth.users where lower(email) = lower(target_email) and email_confirmed_at is not null limit 1;
  if target_uid is null then
    raise exception 'Verified user with email % not found.', target_email;
  end if;

  insert into public.user_roles (user_id, role, granted_by)
  values (target_uid, 'admin', target_uid)
  on conflict (user_id, role) do nothing;

  return true;
end;
$$;

-- ==========================================
-- 2. CATALOG, MEDIA & HOMEPAGE QUEUES
-- ==========================================
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  parent_id uuid references public.categories(id) on delete set null,
  description text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  slug text not null unique,
  short_description text,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  tags text[] not null default '{}',
  selling_price_paise int not null check (selling_price_paise >= 0),
  compare_at_price_paise int check (compare_at_price_paise is null or compare_at_price_paise >= 0),
  gst_rate_bps int not null default 1800,
  gst_inclusive boolean not null default true,
  stock_qty int not null default 0 check (stock_qty >= 0),
  reserved_qty int not null default 0 check (reserved_qty >= 0),
  low_stock_threshold int not null default 5,
  dimensions_mm jsonb,
  weight_grams int,
  material_default text,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published', 'archived')),
  scheduled_publish_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Confidential unit cost & recipe table: ADMIN-ONLY (zero public SELECT)
create table public.product_cost_recipes (
  product_id uuid primary key references public.products(id) on delete cascade,
  unit_cost_paise int not null default 0,
  filament_grams numeric(10,2) not null default 0,
  material_cost_paise int not null default 0,
  machine_electricity_paise int not null default 0,
  labour_paise int not null default 0,
  finishing_paise int not null default 0,
  packaging_paise int not null default 0,
  estimated_shipping_paise int not null default 0,
  updated_at timestamptz not null default now()
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  name text not null,
  attributes jsonb not null default '{}',
  price_delta_paise int not null default 0,
  stock_qty int not null default 0 check (stock_qty >= 0),
  is_active boolean not null default true
);

create table public.product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  public_url text not null,
  alt_text text not null default '',
  sort_order int not null default 0,
  crop_meta jsonb,
  created_at timestamptz not null default now()
);

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  sort_mode text not null default 'manual' check (sort_mode in ('manual', 'newest', 'price_asc', 'price_desc', 'bestselling')),
  is_visible boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  sort_order int not null default 0
);

create table public.collection_products (
  collection_id uuid not null references public.collections(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  position int not null default 0,
  primary key (collection_id, product_id)
);

create table public.homepage_banners (
  id uuid primary key default gen_random_uuid(),
  eyebrow text,
  headline text not null,
  subheadline text,
  cta_label text,
  cta_href text,
  image_url text,
  is_active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  sort_order int not null default 0
);

-- ==========================================
-- 3. CARTS, ORDERS, PAYMENTS & STOCK
-- ==========================================
create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  variant_id uuid references public.product_variants(id) on delete set null,
  quantity int not null check (quantity > 0),
  unique (cart_id, product_id, variant_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address jsonb not null,
  payment_method text not null check (payment_method in ('razorpay', 'cod')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded', 'partially_refunded')),
  order_status text not null default 'pending_payment' check (
    order_status in ('pending_payment', 'confirmed', 'printing', 'post_processing', 'quality_check', 'packed', 'shipped', 'delivered', 'cancelled', 'refunded')
  ),
  subtotal_paise int not null,
  discount_paise int not null default 0,
  tax_paise int not null default 0,
  shipping_paise int not null default 0,
  total_paise int not null,
  idempotency_key text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  sku_snapshot text not null,
  name_snapshot text not null,
  variant_snapshot text,
  unit_price_paise int not null,
  gst_rate_bps int not null,
  quantity int not null check (quantity > 0),
  line_total_paise int not null
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null default 'razorpay',
  provider_order_id text unique,
  provider_payment_id text unique,
  amount_paise int not null,
  fee_paise int not null default 0,
  status text not null default 'created',
  verified_at timestamptz,
  raw_metadata jsonb,
  created_at timestamptz not null default now()
);

create table public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  carrier text,
  tracking_id text,
  tracking_url text,
  shipped_at timestamptz,
  delivered_at timestamptz
);

create table public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,
  message text not null,
  actor_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- Admin-only internal notes
create table public.order_notes (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  author_id uuid references auth.users(id),
  note text not null,
  created_at timestamptz not null default now()
);

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  delta int not null,
  reason text not null check (reason in ('reserve', 'deduct', 'restore', 'manual_adjustment', 'restock')),
  actor_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- ==========================================
-- 4. 3D PRINTING MATERIALS, EXPENSES & QUOTES
-- ==========================================
create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_name text,
  phone text,
  email text,
  website text,
  notes text,
  created_at timestamptz not null default now()
);

create table public.materials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  material_type text not null,
  colour text not null,
  supplier_id uuid references public.suppliers(id) on delete set null,
  cost_per_kg_paise int not null default 0,
  stock_grams numeric(12,2) not null default 0,
  low_stock_grams numeric(12,2) not null default 500,
  updated_at timestamptz not null default now()
);

create table public.material_movements (
  id uuid primary key default gen_random_uuid(),
  material_id uuid not null references public.materials(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  delta_grams numeric(12,2) not null,
  reason text not null,
  created_at timestamptz not null default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('filament', 'electricity', 'labour', 'packaging', 'shipping', 'maintenance', 'marketing', 'software', 'other')),
  description text not null,
  amount_paise int not null check (amount_paise >= 0),
  incurred_on date not null default current_date,
  is_actual boolean not null default true,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  quote_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  material_requested text not null,
  quantity int not null default 1 check (quantity > 0),
  dimensions_notes text,
  customer_notes text,
  status text not null default 'submitted' check (status in ('submitted', 'reviewing', 'quoted', 'revised', 'approved', 'converted', 'rejected')),
  converted_order_id uuid references public.orders(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quote_versions (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quotes(id) on delete cascade,
  version_number int not null,
  quoted_total_paise int not null,
  estimated_lead_days int not null default 5,
  admin_notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.quote_attachments (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quotes(id) on delete cascade,
  file_name text not null,
  file_ext text not null,
  file_size_bytes bigint not null,
  storage_path text not null,
  created_at timestamptz not null default now()
);

-- ==========================================
-- 5. REVIEWS, AUDIT LOGS, ISSUES & SETTINGS
-- ==========================================
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  reviewer_name text not null,
  reviewer_handle text,
  rating numeric(2,1) not null check (rating >= 1 and rating <= 5),
  title text,
  body text not null,
  media_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create table public.issue_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  reporter_email text,
  page_url text,
  description text not null,
  status text not null default 'open' check (status in ('open', 'investigating', 'resolved')),
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ==========================================
-- 6. ROW LEVEL SECURITY (STRICT LEAST-PRIVILEGE)
-- ==========================================
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.addresses enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_cost_recipes enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_media enable row level security;
alter table public.collections enable row level security;
alter table public.collection_products enable row level security;
alter table public.homepage_banners enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.shipments enable row level security;
alter table public.order_events enable row level security;
alter table public.order_notes enable row level security;
alter table public.stock_movements enable row level security;
alter table public.suppliers enable row level security;
alter table public.materials enable row level security;
alter table public.material_movements enable row level security;
alter table public.expenses enable row level security;
alter table public.quotes enable row level security;
alter table public.quote_versions enable row level security;
alter table public.quote_attachments enable row level security;
alter table public.reviews enable row level security;
alter table public.audit_logs enable row level security;
alter table public.issue_reports enable row level security;
alter table public.site_settings enable row level security;

create policy "Public read visible categories" on public.categories for select using (is_visible = true or public.is_admin());
create policy "Public read published products" on public.products for select using (status = 'published' or public.is_admin());
create policy "Public read active variants" on public.product_variants for select using (is_active = true or public.is_admin());
create policy "Public read product media" on public.product_media for select using (true);
create policy "Public read visible collections" on public.collections for select using (is_visible = true or public.is_admin());
create policy "Public read collection products" on public.collection_products for select using (true);
create policy "Public read active banners" on public.homepage_banners for select using (is_active = true or public.is_admin());
create policy "Public read published reviews" on public.reviews for select using (is_published = true or public.is_admin());
create policy "Public read public settings" on public.site_settings for select using (key in ('contact', 'social', 'brand') or public.is_admin());

create policy "Own profile" on public.profiles for all using (auth.uid() = id or public.is_admin());
create policy "Own addresses" on public.addresses for all using (auth.uid() = user_id or public.is_admin());
create policy "Own carts" on public.carts for all using (auth.uid() = user_id or public.is_admin());
create policy "Own cart items" on public.cart_items for all using (
  exists (select 1 from public.carts c where c.id = cart_id and (c.user_id = auth.uid() or public.is_admin()))
);
create policy "Own orders read" on public.orders for select using (auth.uid() = user_id or public.is_admin());
create policy "Own order items read" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);
create policy "Own order events read" on public.order_events for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);
create policy "Own shipments read" on public.shipments for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);
create policy "Own quotes read" on public.quotes for select using (auth.uid() = user_id or public.is_admin());
create policy "Submit quote" on public.quotes for insert with check (auth.uid() = user_id or user_id is null);
create policy "Submit issue report" on public.issue_reports for insert with check (true);

create policy "Admin only user_roles" on public.user_roles for all using (public.is_admin());
create policy "Admin only cost recipes" on public.product_cost_recipes for all using (public.is_admin());
create policy "Admin only order notes" on public.order_notes for all using (public.is_admin());
create policy "Admin only payments" on public.payments for all using (public.is_admin());
create policy "Admin only stock movements" on public.stock_movements for all using (public.is_admin());
create policy "Admin only suppliers" on public.suppliers for all using (public.is_admin());
create policy "Admin only materials" on public.materials for all using (public.is_admin());
create policy "Admin only material movements" on public.material_movements for all using (public.is_admin());
create policy "Admin only expenses" on public.expenses for all using (public.is_admin());
create policy "Admin only audit logs" on public.audit_logs for all using (public.is_admin());
create policy "Admin manage catalog" on public.products for all using (public.is_admin());
create policy "Admin manage categories" on public.categories for all using (public.is_admin());
create policy "Admin manage media" on public.product_media for all using (public.is_admin());
create policy "Admin manage collections" on public.collections for all using (public.is_admin());
create policy "Admin manage collection_products" on public.collection_products for all using (public.is_admin());
create policy "Admin manage banners" on public.homepage_banners for all using (public.is_admin());
create policy "Admin manage orders" on public.orders for all using (public.is_admin());
create policy "Admin manage quotes" on public.quotes for all using (public.is_admin());
create policy "Admin manage reviews" on public.reviews for all using (public.is_admin());
create policy "Admin manage settings" on public.site_settings for all using (public.is_admin());
