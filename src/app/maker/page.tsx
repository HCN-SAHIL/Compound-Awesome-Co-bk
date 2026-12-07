export default function MakerDeskPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-parchment-300 pb-5">
        <span className="guild-stamp">Maker Role · Isolated Bench</span>
        <h1 className="font-serif text-3xl font-bold text-iron-900 mt-2">Maker Desk</h1>
        <p className="text-sm text-iron-700 mt-1">
          Manage only your own pieces, stock counts, digital files, and incoming orders. Payout shares are tracked
          by the workshop owner.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
        <div className="workshop-card p-5 space-y-2">
          <p className="uppercase tracking-wider text-brass-600">My Pieces</p>
          <p className="text-iron-800 text-sm">
            Create &amp; edit physical or digital listings scoped to your `maker_id` via Supabase RLS.
          </p>
        </div>
        <div className="workshop-card p-5 space-y-2">
          <p className="uppercase tracking-wider text-brass-600">My Orders</p>
          <p className="text-iron-800 text-sm">
            View only `order_items` belonging to your bench and update build progress.
          </p>
        </div>
        <div className="workshop-card p-5 space-y-2">
          <p className="uppercase tracking-wider text-brass-600">Commission Share</p>
          <p className="text-iron-800 text-sm">
            Per-item `maker_share_paise` recorded automatically; payouts settled offline in v1.
          </p>
        </div>
      </div>
    </div>
  );
}
