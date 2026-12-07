import Link from 'next/link';
import { Package, Download, MessageSquare, Bookmark } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-parchment-300 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="guild-stamp">Collector Ledger</span>
          <h1 className="font-serif text-3xl font-bold text-iron-900 mt-2">Your Account</h1>
          <p className="text-sm text-iron-700 mt-1">
            Orders, private digital download links, active commission threads, and saved pieces.
          </p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-brass-600">
          Phase 2 Sign-In Ready (Supabase Auth)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="workshop-card p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rust-600">
            <Package className="w-4 h-4" /> Order History &amp; Tracking
          </div>
          <p className="text-sm text-iron-700">
            Track physical builds from <span className="font-mono">printing</span> →{' '}
            <span className="font-mono">post_processing</span> → <span className="font-mono">shipped</span>.
          </p>
          <Link href="/shop" className="font-mono text-xs uppercase tracking-wider text-iron-900 underline">
            Browse Ready-Made Pieces →
          </Link>
        </div>

        <div className="workshop-card p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rust-600">
            <Download className="w-4 h-4" /> Digital Downloads
          </div>
          <p className="text-sm text-iron-700">
            Purchased STL, 3MF, STEP, and pattern files appear here with private time-limited signed links after
            payment.
          </p>
        </div>

        <div className="workshop-card p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rust-600">
            <MessageSquare className="w-4 h-4" /> My Commissions
          </div>
          <p className="text-sm text-iron-700">
            Review quotes, pay deposits, inspect bench progress photos, approve your build, and settle the balance.
          </p>
          <Link href="/commissions" className="font-mono text-xs uppercase tracking-wider text-iron-900 underline">
            Request a Commission →
          </Link>
        </div>

        <div className="workshop-card p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rust-600">
            <Bookmark className="w-4 h-4" /> Saved Pieces
          </div>
          <p className="text-sm text-iron-700">
            Bookmark one-of-a-kind works and small-batch props for later.
          </p>
        </div>
      </div>
    </div>
  );
}
