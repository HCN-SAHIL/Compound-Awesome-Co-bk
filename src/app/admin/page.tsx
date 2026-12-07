export default function AdminForgePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <div className="border-b border-zinc-800 pb-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-500">
          MFA AAL2 Verified · Operations Console
        </p>
        <h1 className="font-serif text-3xl font-bold text-zinc-100 mt-1">
          Forge Operations &amp; Cost Ledger
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
        <div className="border border-zinc-800 bg-zinc-900/60 p-5 space-y-2">
          <p className="text-zinc-400 uppercase tracking-wider">Production Pipeline</p>
          <p className="text-zinc-100 text-sm">
            confirmed → printing → post_processing → quality_check → packed → shipped
          </p>
        </div>
        <div className="border border-zinc-800 bg-zinc-900/60 p-5 space-y-2">
          <p className="text-zinc-400 uppercase tracking-wider">Confidential Cost Recipes</p>
          <p className="text-zinc-100 text-sm">
            Protected by strict `is_admin()` RLS on `product_cost_recipes`, `materials`, and `expenses`.
          </p>
        </div>
        <div className="border border-zinc-800 bg-zinc-900/60 p-5 space-y-2">
          <p className="text-zinc-400 uppercase tracking-wider">Custom Quote Queue</p>
          <p className="text-zinc-100 text-sm">
            Review uploaded `.stl` / `.obj` / `.3mf` / `.step` meshes from `quote-uploads`.
          </p>
        </div>
      </div>
    </div>
  );
}
