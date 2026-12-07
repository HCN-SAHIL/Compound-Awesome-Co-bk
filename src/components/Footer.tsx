import Link from 'next/link';
import { Hammer } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-iron-900 text-parchment-200 border-t-4 border-rust-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 bg-rust-600 text-parchment-50 border border-brass-500 flex items-center justify-center">
              <Hammer className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-bold text-parchment-50">Compound Awesome Co.</h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass-400">
                Awesomeness Formulated
              </p>
            </div>
          </div>
          <p className="text-sm text-parchment-300/85 max-w-md leading-relaxed">
            An artisanal engineering &amp; fabrication workshop crafting weathered cosplay props, collector busts,
            desk hardware, and bespoke 3D-printed commissions. Every piece is sanded, primed, and patinated by hand.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-brass-300">
            <span className="border border-brass-500/40 px-2.5 py-1">Hand-Weathered</span>
            <span className="border border-brass-500/40 px-2.5 py-1">Small-Batch Forge</span>
            <span className="border border-brass-500/40 px-2.5 py-1">Ships Across India</span>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-brass-400">Workshop</h4>
          <ul className="space-y-2 text-sm text-parchment-300">
            <li><Link href="/shop" className="hover:text-parchment-50">Ready-Made Bench</Link></li>
            <li><Link href="/commissions" className="hover:text-parchment-50">Request Custom Commission</Link></li>
            <li><Link href="/checkout" className="hover:text-parchment-50">Satchel &amp; Checkout</Link></li>
            <li><Link href="/admin" className="hover:text-parchment-50">Forge Ledger (Admin)</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-brass-400">Direct Bench Line</h4>
          <p className="text-xs text-parchment-300/80 leading-relaxed">
            Scan to message the workshop directly on WhatsApp for custom sizing, prop timelines, or bulk guild orders.
          </p>
          <div className="inline-block bg-parchment-50 p-2 border border-brass-500">
            <img
              src="/images/whatsapp-qr.jpg"
              alt="Compound Awesome Co. WhatsApp QR"
              className="w-24 h-24 object-cover"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-iron-700 py-5 px-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-parchment-400">
        © {new Date().getFullYear()} Compound Awesome Co. · Crafted with Iron, Resin &amp; Patience
      </div>
    </footer>
  );
}
