import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CRAFT_PRODUCTS, MAKERS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

export default async function MakerProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const maker = MAKERS.find((m) => m.slug === slug);
  if (!maker) notFound();

  const pieces = CRAFT_PRODUCTS.filter((p) => p.makerSlug === maker.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="font-mono text-xs uppercase tracking-[0.16em] text-iron-700">
        <Link href="/makers" className="hover:text-rust-600">
          Makers
        </Link>{' '}
        / <span className="text-iron-900">{maker.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-parchment-50 border border-parchment-300 p-6 sm:p-8">
        <div className="lg:col-span-4">
          <img
            src={maker.portrait}
            alt={maker.name}
            className="w-full aspect-square object-cover border border-iron-900/30"
          />
        </div>
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className="makers-mark">{maker.craftFocus}</span>
            <span className="makers-mark">{maker.location}</span>
            {maker.isOwner && <span className="guild-stamp">Founding Workshop</span>}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-iron-900">{maker.name}</h1>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brass-600">{maker.title}</p>
          <p className="text-base text-iron-800 leading-relaxed max-w-2xl">{maker.story}</p>
          <div className="pt-2">
            <Link href="/commissions" className="workshop-btn-primary">
              Request a Commission with {maker.name}
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-iron-900 border-b border-parchment-300 pb-3">
          Pieces by {maker.name} ({pieces.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pieces.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
