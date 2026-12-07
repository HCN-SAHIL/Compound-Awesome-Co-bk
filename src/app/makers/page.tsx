import Link from 'next/link';
import { MAKERS, CRAFT_PRODUCTS } from '@/data/catalog';

export default function MakersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-parchment-300 pb-6 space-y-2">
        <span className="guild-stamp">The Guild</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-iron-900 pt-1">
          Makers &amp; Partner Benches
        </h1>
        <p className="text-sm sm:text-base text-iron-700 max-w-2xl">
          Compound Awesome Co. brings together our founding forge and independent sculptors, finishers, and
          mechanical drafters. Each maker sets their craft; every piece carries their mark.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {MAKERS.map((maker) => {
          const count = CRAFT_PRODUCTS.filter((p) => p.makerSlug === maker.slug).length;
          return (
            <Link
              key={maker.id}
              href={`/makers/${maker.slug}`}
              className="workshop-card overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-parchment-200 border-b border-parchment-300">
                <img src={maker.portrait} alt={maker.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="makers-mark">{maker.craftFocus}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-brass-600">
                      {maker.location}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-iron-900">{maker.name}</h2>
                  <p className="font-mono text-[11px] text-iron-700">{maker.title}</p>
                  <p className="text-sm text-iron-800 leading-relaxed pt-1">{maker.story}</p>
                </div>

                <div className="pt-4 border-t border-dashed border-parchment-300 flex items-center justify-between font-mono text-xs text-rust-600">
                  <span>{count} {count === 1 ? 'Piece' : 'Pieces'} on the Bench</span>
                  <span>View Bench →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
