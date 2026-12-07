# Compound Awesome Co. — Complete Development Architecture

**Goal:** An online shop for handmade engineering, art, craft, collectibles, and cosplay props that feels like walking into a working workshop: worn, warm, tactile, and artistic—never techy.

**Existing Stack:** Next.js 15 (App Router) + TypeScript + Tailwind CSS + Supabase (PostgreSQL, Auth, Storage, RLS) + Razorpay + Vercel.  
**Out of v1:** 3D product previews (Phase 6), Shopify (declined).

---

## 1. Visual & Tactile Craftsmanship System

- **Palette (Light Parchment Theme Only):**
  - Raw canvas / parchment: `#F4EDE2`, `#FAF6F0`, `#EAE0D0` (no pure `#FFFFFF`, no blue, no glowing gradients)
  - Oxidised rust & burnt umber: `#9A3F24`, `#7C2D12`
  - Aged brass & bronze: `#B68642`, `#8C6239`
  - Forge charcoal: `#1E1916`
- **Typography:**
  - Headings: `Playfair Display` (stamped, letterpress feel)
  - Body: `Lora` (warm humanist serif)
  - Labels, prices, edition numbers, materials: `IBM Plex Mono` (typewriter feel)
- **Textures & Motion:**
  - Stitched/riveted borders, hand-drawn dividers, stamped "maker's mark" badges instead of pill tags.
  - Specimen/workshop tag cards in uneven, gallery-like arrangements.
  - Slow, physical motion (tag swing on hover, ink-stamp press), never slick or bouncy.

---

## 2. What It Sells (All in One Place)

1. **Ready-Made Pieces & Made-to-Order Commissions**
2. **Physical Shipped Items & Digital Downloads** (patterns, templates, STL/CAD files)
3. **Owner's Own Pieces & Pieces from Partner Makers** (with per-maker commission share tracking; payouts settled offline by the owner in v1)

### Five Craft Categories
1. **Engineering**
2. **Art**
3. **Craft**
4. **Collectibles**
5. **Cosplay Props**

---

## 3. Site Map & Routes

```text
/                       Home (workbench hero, featured pieces, 5 crafts, makers strip, process)
├── /shop               Browse & search all pieces (filters: craft, maker, kind, fulfilment, price)
│   └── /[slug]         Piece detail (gallery, story, materials, edition/stock, maker card, options, 3D-later slot)
├── /commissions        How it works, past commissions, & request form (idea, refs, size, budget, deadline)
├── /makers             Guild makers directory
│   └── /[slug]         Maker profile (portrait, story, craft, their pieces)
├── /workshop           The Workshop (story, tools, weathering & finishing process)
├── /checkout           Satchel dispatch, shipping zones, & Razorpay / COD
├── /account            Customer account (orders, digital downloads, commission threads, saved pieces)
├── /maker              Maker Desk (own pieces, own orders — maker role)
└── /admin              Back Office (everything — owner role, MFA AAL2)
```

---

## 4. Data Model & Security (`supabase/migrations/`)

- **Base Schema (`0001_initial_schema.sql`):** `profiles`, `user_roles`, `addresses`, `categories`, `products`, `product_cost_recipes` (admin-only), `product_variants`, `product_media`, `carts`, `orders`, `order_items`, `payments`, `shipments`, `order_events`, `order_notes`, `stock_movements`, `suppliers`, `materials`, `expenses`, `custom_quotes`, `audit_logs`.
- **Phase 2 Extension (`0002_makers_digital_commissions.sql`):**
  - `makers` (linked to `user_id`, `commission_rate_bps`)
  - `products` extended with `maker_id`, `kind` (`physical` | `digital`), `fulfilment` (`ready` | `made_to_order`), `edition_size`
  - `digital_files` (private bucket; signed URLs generated server-side only after verifying a `paid` order)
  - `order_items.maker_id` & `order_items.maker_share_paise`
  - `shipping_zones`, `commission_quotes` (deposit + balance), `commission_messages`
- **Row-Level Security:** Enabled on every table. `has_role()` / `is_admin()` security-definer functions. Makers write only their own products and read only order items for their pieces.

---

## 5. Phased Delivery Plan

1. **Phase 1 — Look & Storefront:** Design system, Home, Shop, Piece, Makers, Workshop pages with realistic sample catalogue (no sign-in required).
2. **Phase 2 — Real Catalogue & Back Office:** Supabase Auth sign-in, Owner Back Office, Maker Desk, live product/maker/stock management.
3. **Phase 3 — Basket & Checkout:** Guest-to-account basket merge, shipping zones, Razorpay/COD webhooks, atomic stock decrement, private signed digital download links, order emails.
4. **Phase 4 — Commissions:** Request form, maker/owner quotes, deposit payment, progress photo thread, approval, balance payment.
5. **Phase 5 — Polish:** Journal (build logs), reviews, saved pieces, SEO structured data, share images, performance pass.
6. **Phase 6 — Later:** Interactive 3D previews (`ModelPreviewSlot`) and automated maker payouts.
