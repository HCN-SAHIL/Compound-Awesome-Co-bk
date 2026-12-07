'use client';

import Link from 'next/link';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from './CartProvider';
import { formatPaise } from '@/data/catalog';

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQty, removeItem, subtotalPaise } = useCart();

  if (!isOpen) return null;

  const freeShippingThreshold = 199900;
  const remaining = Math.max(0, freeShippingThreshold - subtotalPaise);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-iron-950/60 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-parchment-100 border-l-2 border-iron-900 h-full flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-parchment-300 flex items-center justify-between bg-parchment-50">
          <div>
            <h2 className="font-serif text-xl font-bold text-iron-900">Workshop Satchel</h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass-600">
              Ready-Made Artifacts
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 border border-iron-900/20 hover:bg-parchment-200 text-iron-900"
            aria-label="Close satchel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-2.5 bg-iron-900 text-parchment-200 font-mono text-[11px] tracking-[0.12em]">
          {remaining === 0
            ? '✓ Complimentary workshop shipping unlocked.'
            : `Add ${formatPaise(remaining)} more for complimentary shipping.`}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <p className="font-serif text-lg text-iron-800">Your satchel is currently empty.</p>
              <p className="text-sm text-iron-700/80">
                Browse the Ready-Made Bench or commission a custom piece from raw files.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <Link href="/shop" onClick={() => setIsOpen(false)} className="workshop-btn-primary">
                  Explore Ready-Made Bench
                </Link>
                <Link href="/commissions" onClick={() => setIsOpen(false)} className="workshop-btn-secondary">
                  Request Custom Commission
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.finish}`}
                className="flex gap-4 bg-parchment-50 border border-parchment-300 p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover border border-parchment-300 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2">
                    <h3 className="font-serif font-semibold text-sm text-iron-900 truncate">{item.name}</h3>
                    <button
                      onClick={() => removeItem(item.productId, item.finish)}
                      className="text-iron-700 hover:text-rust-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass-600 mt-0.5">
                    Finish: {item.finish}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-iron-800/30 bg-parchment-100">
                      <button
                        onClick={() => updateQty(item.productId, item.finish, item.quantity - 1)}
                        className="p-1.5 hover:bg-parchment-200"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 font-mono text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.productId, item.finish, item.quantity + 1)}
                        className="p-1.5 hover:bg-parchment-200"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-mono text-sm font-semibold text-iron-900">
                      {formatPaise(item.unitPricePaise * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-parchment-300 bg-parchment-50 space-y-4">
            <div className="flex items-center justify-between font-mono text-sm">
              <span className="uppercase tracking-[0.14em] text-iron-700">Subtotal (GST Incl.)</span>
              <span className="text-lg font-bold text-iron-900">{formatPaise(subtotalPaise)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="workshop-btn-primary w-full"
            >
              Proceed to Dispatch <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
