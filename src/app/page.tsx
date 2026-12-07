import Link from 'next/link';
import { ArrowRight, Hammer, Layers, Paintbrush, ShieldCheck, Wrench } from 'lucide-react';
import { COLLECTOR_REVIEWS, CRAFT_CATEGORIES, CRAFT_PRODUCTS, MAKERS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const featured = CRAFT_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* HERO: Working workshop feel */}
      <section className="relative border-b-2 border-iron-900/15 bg-parchment-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="guild-stamp">
              <Hammer className="w-3.5 h-3.5" /> Handmade Engineering, Art &amp; Props
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold text-iron-900 leading-[1.08] tracking-tight">
              Raw Filament, <br />
              <span className="text-rust-600 italic font-semibold">Iron-Weathered</span> Soul.
            </h1>

            <p className="text-base sm:text-lg text-iron-800/90 leading-relaxed max-w-xl">
              Step into a working workshop. We craft ready-made collectibles, battle-scarred cosplay props,
              downloadable maker patterns, and bespoke commissions—built by our bench and partner artisans.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/shop" className="workshop-btn-primary">
                Browse the Bench <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/commissions" className="workshop-btn-secondary">
                Commission a Piece
              </Link>
            </div>

            <div className="pt-4 border-t border-parchment-300 grid grid-cols-3 gap-4 font-mono text-xs">
              <div>
                <p className="text-iron-900 font-bold text-base">Physical &amp; STL</p>
                <p className="text-iron-700/80 uppercase tracking-wider text-[10px]">Shipped &amp; Digital</p>
              </div>
              <div>
                <p className="text-iron-900 font-bold text-base">Hand-Patina</p>
                <p className="text-iron-700/80 uppercase tracking-wider text-[10px]">Iron, Brass &amp; Soot</p>
              </div>
              <div>
                <p className="text-iron-900 font-bold text-base">Guild Makers</p>
                <p className="text-iron-700/80 uppercase tracking-wider text-[10px]">Multi-Bench Craft</p>
              </div>
            </div>
          </div>

          {/* Uneven gallery-style workbench collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-start">
            <div className="col-span-7 workshop-card p-2.5 bg-parchment-50 rotate-[-0.6deg]">
              <img
                src="/images/iron-man-mk1.jpg"
                alt="Mk. I Hammered Cave-Forge Helm"
                className="w-full h-72 sm:h-80 object-cover border border-parchment-300"
              />
              <div className="pt-2.5 pb-1 px-1 flex justify-between items-center font-mono text-[10px] uppercase tracking-[0.14em] text-iron-700">
                <span>Mk. I Iron-Oxide Helm</span>
                <span className="text-rust-600 font-semibold">Cosplay Props</span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-5 pt-4">
              <div className="workshop-card p-2 bg-parchment-50 rotate-[0.8deg]">
                <img
                  src="/images/batarang-kit.jpg"
                  alt="Gunmetal Batarang Armory Set"
                  className="w-full h-32 sm:h-36 object-cover border border-parchment-300"
                />
                <p className="pt-2 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-iron-700 truncate">
                  Armory Batarang Kit
                </p>
              </div>
              <div className="workshop-card p-2 bg-parchment-50 rotate-[-0.4deg]">
                <img
                  src="/images/custom-showcase.jpg"
                  alt="Custom workshop showcase"
                  className="w-full h-32 sm:h-36 object-cover border border-parchment-300"
                />
                <p className="pt-2 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-iron-700 truncate">
                  Bespoke Forge Work
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE FIVE CRAFTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <div className="pb-5 border-b border-parchment-300 flex items-end justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass-600">
              Five Disciplines
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-iron-900 mt-1">
              Explore by Craft
            </h2>
          </div>
          <Link href="/shop" className="font-mono text-xs uppercase tracking-[0.16em] text-rust-600 hover:underline">
            Full Catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
          {CRAFT_CATEGORIES.map((c, idx) => (
            <Link
              key={c.name}
              href="/shop"
              className="bg-parchment-50 border border-parchment-300 p-4 hover:border-rust-600 transition-colors flex flex-col justify-between gap-2"
            >
              <span className="font-mono text-[10px] text-brass-600 uppercase tracking-[0.18em]">
                0{idx + 1} · Craft
              </span>
              <h3 className="font-serif text-lg font-bold text-iron-900">{c.name}</h3>
              <p className="text-xs text-iron-700 leading-relaxed">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED SPECIMENS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-parchment-300">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass-600">
              From the Workbench
            </span>
            <h2 className="font-serif text-3xl font-bold text-iron-900 mt-1">Featured Pieces</h2>
          </div>
          <Link
            href="/shop"
            className="font-mono text-xs uppercase tracking-[0.16em] text-rust-600 hover:underline"
          >
            View All {CRAFT_PRODUCTS.length} Works →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* COMMISSION CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-iron-900 text-parchment-100 border-2 border-brass-500/50 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass-400">
              Bespoke Made-to-Order Commissions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-parchment-50">
              Have a Custom Prop, Bust, or Mechanical Part in Mind?
            </h2>
            <p className="text-sm text-parchment-300 leading-relaxed max-w-2xl">
              Send your idea, reference photos, or .STL/.STEP file. We quote material &amp; weathering, take a
              deposit, share bench progress photos, and ship only after your approval.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/commissions"
              className="inline-flex items-center gap-2 bg-brass-500 text-iron-950 border border-brass-300 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] font-semibold hover:bg-brass-400 transition-colors"
            >
              Request a Commission <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MAKERS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between pb-6 border-b border-parchment-300">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rust-600">
              The Guild
            </span>
            <h2 className="font-serif text-3xl font-bold text-iron-900 mt-1">Makers Behind the Bench</h2>
          </div>
          <Link href="/makers" className="font-mono text-xs uppercase tracking-[0.16em] text-rust-600 hover:underline">
            All Makers →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {MAKERS.map((m) => (
            <Link key={m.id} href={`/makers/${m.slug}`} className="workshop-card p-5 flex gap-4 items-start">
              <img
                src={m.portrait}
                alt={m.name}
                className="w-20 h-20 object-cover border border-iron-900/30 shrink-0"
              />
              <div className="space-y-1">
                <span className="makers-mark">{m.craftFocus}</span>
                <h3 className="font-serif text-lg font-bold text-iron-900">{m.name}</h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-brass-600">{m.location}</p>
                <p className="text-xs text-iron-700 line-clamp-2 pt-1">{m.story}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CRAFTSMANSHIP PROCESS */}
      <section id="craft" className="bg-parchment-200/70 border-y border-parchment-300 my-8 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rust-600">
              Process Story
            </span>
            <h2 className="font-serif text-3xl font-bold text-iron-900 mt-1">
              Engineering Rigor Meets Old-World Weathering
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Layers,
                step: '01 · Structural Slice',
                title: 'Load-Bearing Geometry',
                desc: 'Tuned wall perimeters, brass heat-set inserts, and gyroid infill built for real handling.',
              },
              {
                icon: Wrench,
                step: '02 · Bench Sanding',
                title: 'Zero Layer-Line Trace',
                desc: 'Progressive wet-sanding and filler-priming until seams vanish like cast metal.',
              },
              {
                icon: Paintbrush,
                step: '03 · Oxide & Patina',
                title: 'Hand-Brushed Rust',
                desc: 'Layered iron-oxide washes, graphite rubs, and oil grime for authentic lived-in character.',
              },
              {
                icon: ShieldCheck,
                step: '04 · Sealed Dispatch',
                title: 'Crate-Grade Packing',
                desc: 'Matte UV clear-coat and custom-fitted foam bracing for safe transit.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-parchment-50 border border-parchment-300 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass-600">
                    {item.step}
                  </span>
                  <item.icon className="w-4 h-4 text-rust-600" />
                </div>
                <h3 className="font-serif text-lg font-bold text-iron-900">{item.title}</h3>
                <p className="text-sm text-iron-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTOR REVIEWS */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="pb-6 border-b border-parchment-300">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass-600">
            Field Reports
          </span>
          <h2 className="font-serif text-3xl font-bold text-iron-900 mt-1">
            From Cosplayers &amp; Collectors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {COLLECTOR_REVIEWS.map((rev) => (
            <div key={rev.id} className="workshop-card overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-parchment-200 border-b border-parchment-300">
                <img src={rev.image} alt={rev.collector} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-iron-800 italic leading-relaxed">“{rev.quote}”</p>
                <div className="pt-3 border-t border-parchment-300 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-iron-900">
                    {rev.collector} · {rev.city}
                  </span>
                  <span className="text-brass-600">{rev.item}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
