import Link from 'next/link';
import { CraftProduct, MAKERS, formatPaise } from '@/data/catalog';

export function ProductCard({ product }: { product: CraftProduct }) {
  const maker = MAKERS.find((m) => m.slug === product.makerSlug);

  return (
    <Link href={`/shop/${product.slug}`} className="workshop-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-parchment-200 overflow-hidden border-b border-parchment-300">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
        {/* Stamped Maker's Mark (no pill shapes) */}
        <span className="absolute top-3 left-3 bg-parchment-100/95 border border-iron-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-iron-900 shadow-[2px_2px_0px_0px_#1E1916]">
          {product.category}
        </span>
        <span className="absolute bottom-3 right-3 bg-iron-900/90 text-brass-300 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] border border-brass-500/40">
          {product.kind === 'digital' ? 'Digital File' : product.fulfilment === 'ready' ? 'Ready-Made' : 'Made to Order'}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-brass-600">
            <span>{product.sku}</span>
            <span>{product.editionLabel}</span>
          </div>
          <h3 className="font-serif text-lg font-bold text-iron-900 mt-1.5 group-hover:text-rust-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-iron-700/90 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-dashed border-parchment-300 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-base font-bold text-iron-900">
                {formatPaise(product.pricePaise)}
              </span>
              {product.compareAtPaise && (
                <span className="font-mono text-xs text-iron-700/60 line-through">
                  {formatPaise(product.compareAtPaise)}
                </span>
              )}
            </div>
            {maker && (
              <p className="font-mono text-[10px] text-iron-700/80 mt-0.5">
                By {maker.name}
              </p>
            )}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-rust-600 group-hover:underline">
            Inspect →
          </span>
        </div>
      </div>
    </Link>
  );
}
