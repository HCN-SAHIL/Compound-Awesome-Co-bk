'use client';

import Link from 'next/link';
import { Hammer, ShoppingBag, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useCart } from './CartProvider';

export function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-parchment-100/95 backdrop-blur-sm border-b-2 border-iron-900/20">
      <div className="bg-iron-900 text-parchment-200 text-[11px] font-mono tracking-[0.18em] uppercase py-1.5 px-4 text-center">
        Handmade Engineering · Art · Craft · Collectibles · Cosplay Props — Free Shipping Over ₹1,999
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-9 h-9 bg-rust-600 text-parchment-50 border border-iron-900 flex items-center justify-center shadow-[2px_2px_0px_0px_#1E1916] group-hover:bg-rust-700 transition-colors">
            <Hammer className="w-4 h-4" />
          </span>
          <div>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-iron-900 block leading-none">
              Compound Awesome Co.
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass-600">
              Awesomeness Formulated
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 font-mono text-xs uppercase tracking-[0.15em] text-iron-800">
          <Link href="/shop" className="hover:text-rust-600 transition-colors">
            Shop
          </Link>
          <Link href="/commissions" className="hover:text-rust-600 transition-colors">
            Commissions
          </Link>
          <Link href="/makers" className="hover:text-rust-600 transition-colors">
            Makers
          </Link>
          <Link href="/workshop" className="hover:text-rust-600 transition-colors">
            The Workshop
          </Link>
          <Link href="/account" className="hover:text-rust-600 transition-colors inline-flex items-center gap-1">
            <User className="w-3.5 h-3.5" /> Account
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 border border-iron-900 bg-parchment-50 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-iron-900 shadow-[2px_2px_0px_0px_#1E1916] hover:bg-parchment-200 transition-colors"
            aria-label="Open workshop basket"
          >
            <ShoppingBag className="w-4 h-4 text-rust-600" />
            <span>Basket</span>
            <span className="bg-rust-600 text-parchment-50 px-1.5 py-0.5 text-[10px] font-bold">
              {totalItems}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 border border-iron-900/30 text-iron-900"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-parchment-300 bg-parchment-50 px-4 py-4 space-y-3 font-mono text-xs uppercase tracking-[0.16em]">
          <Link href="/shop" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900">
            Shop
          </Link>
          <Link href="/commissions" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900">
            Commissions
          </Link>
          <Link href="/makers" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900">
            Makers
          </Link>
          <Link href="/workshop" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900">
            The Workshop
          </Link>
          <Link href="/account" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900">
            Account
          </Link>
        </div>
      )}
    </header>
  );
}
