-- Compound Awesome Co. — Phase 2 Schema Extension
-- Adds: Multi-Maker Marketplace, Physical + Digital Downloads, Shipping Zones,
-- and Deposit/Balance Commission Lifecycle.

-- 1. Expand user_roles to include 'maker'
alter table public.user_roles
  drop constraint if exists user_roles_role_check;

alter table public.user_roles
  add constraint user_roles_role_check check (role in ('admin', 'maker', 'customer'));

create or replace function public.has_role(target_role text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = target_role
  );
$$;

-- 2. Makers table (owner + partner artisans)
create table if not exists public.makers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  slug text not null unique,
  name text not null,
  craft_focus text not null,
  story text,
  portrait_url text,
  commission_rate_bps int not null default 8000 check (commission_rate_bps between 0 and 10000),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.makers enable row level security;

create policy "Makers are publicly readable when active"
  on public.makers for select
  using (is_active = true or public.is_admin() or user_id = auth.uid());

create policy "Only admins manage makers"
  on public.makers for all
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Extend products for multi-maker, physical/digital, ready/made-to-order, and editions
alter table public.products
  add column if not exists maker_id uuid references public.makers(id) on delete set null,
  add column if not exists kind text not null default 'physical' check (kind in ('physical', 'digital')),
  add column if not exists fulfilment text not null default 'ready' check (fulfilment in ('ready', 'made_to_order')),
  add column if not exists edition_size int;

-- Makers can manage only their own products
create policy "Makers manage own products"
  on public.products for all
  using (
    public.is_admin()
    or exists (
      select 1 from public.makers m
      where m.id = products.maker_id and m.user_id = auth.uid()
    )
  )
  with check (
    public.is_admin()
    or exists (
      select 1 from public.makers m
      where m.id = products.maker_id and m.user_id = auth.uid()
    )
  );

-- 4. Private digital files for downloadable patterns/templates/STLs
create table if not exists public.digital_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  file_size_bytes bigint,
  created_at timestamptz not null default now()
);

alter table public.digital_files enable row level security;

create policy "Digital files readable by admins, owning maker, or paid buyer"
  on public.digital_files for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.products p
      join public.makers m on m.id = p.maker_id
      where p.id = digital_files.product_id and m.user_id = auth.uid()
    )
    or exists (
      select 1 from public.order_items oi
      join public.orders o on o.id = oi.order_id
      where oi.product_id = digital_files.product_id
        and o.user_id = auth.uid()
        and o.payment_status = 'paid'
    )
  );

-- 5. Maker share tracking on order_items
alter table public.order_items
  add column if not exists maker_id uuid references public.makers(id) on delete set null,
  add column if not exists maker_share_paise int not null default 0;

-- 6. Shipping zones
create table if not exists public.shipping_zones (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  countries text[] not null default '{"India"}',
  flat_rate_paise int not null default 12000,
  free_threshold_paise int not null default 199900,
  is_active boolean not null default true
);

alter table public.shipping_zones enable row level security;

create policy "Shipping zones publicly readable"
  on public.shipping_zones for select
  using (is_active = true or public.is_admin());

-- 7. Commission quotes & progress messages
create table if not exists public.commission_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.custom_quotes(id) on delete cascade,
  maker_id uuid references public.makers(id) on delete set null,
  total_amount_paise int not null check (total_amount_paise > 0),
  deposit_amount_paise int not null check (deposit_amount_paise > 0),
  status text not null default 'sent' check (status in ('sent', 'deposit_paid', 'balance_paid', 'declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.commission_messages (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.custom_quotes(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  body text not null,
  attachments jsonb not null default '[]',
  created_at timestamptz not null default now()
);

alter table public.commission_quotes enable row level security;
alter table public.commission_messages enable row level security;

create policy "Admins and quote owners read commission quotes"
  on public.commission_quotes for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.custom_quotes q
      where q.id = commission_quotes.quote_id and q.user_id = auth.uid()
    )
  );

create policy "Admins and quote owners read commission messages"
  on public.commission_messages for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.custom_quotes q
      where q.id = commission_messages.quote_id and q.user_id = auth.uid()
    )
  );
