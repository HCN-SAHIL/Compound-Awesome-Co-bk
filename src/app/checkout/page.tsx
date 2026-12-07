'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import { formatPaise } from '@/data/catalog';

export default function CheckoutPage() {
  const { items, subtotalPaise, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    customerEmail: '',
    customerPhone: '',
    recipientName: '',
    line1: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const shippingPaise = subtotalPaise >= 199900 || subtotalPaise === 0 ? 0 : 12000;
  const totalPaise = subtotalPaise + shippingPaise;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const idempotencyKey = `cac-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      const res = await fetch('/api/checkout/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idempotencyKey,
          paymentMethod,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone,
          shippingAddress: {
            recipientName: form.recipientName,
            line1: form.line1,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
          },
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to create order');
      }

      clearCart();
      setStatusMsg(
        `Order ${data.order?.order_number ?? ''} created (${
          paymentMethod === 'cod' ? 'Cash on Delivery confirmed' : 'Razorpay order initialized'
        }).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Checkout error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-iron-700 hover:text-rust-600"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Workshop
      </Link>

      <h1 className="font-serif text-3xl font-bold text-iron-900 border-b border-parchment-300 pb-4">
        Workshop Dispatch &amp; Checkout
      </h1>

      {statusMsg && (
        <div className="bg-patina-500/10 border border-patina-600 p-5 font-mono text-sm text-iron-900">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="bg-rust-600/10 border border-rust-600 p-5 font-mono text-sm text-rust-800">
          {errorMsg}
        </div>
      )}

      {items.length === 0 && !statusMsg ? (
        <div className="workshop-card p-8 text-center space-y-4">
          <p className="font-serif text-xl text-iron-900">Your satchel is empty.</p>
          <Link href="/shop" className="workshop-btn-primary">
            Browse Ready-Made Bench
          </Link>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-parchment-50 border border-parchment-300 p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-iron-900">Shipping Coordinates</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Recipient Full Name"
                value={form.recipientName}
                onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                className="bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Phone (+91...)"
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                className="bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
              />
            </div>

            <input
              required
              type="email"
              placeholder="Email for tracking & invoice"
              value={form.customerEmail}
              onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
            />

            <input
              required
              placeholder="Street Address / Landmark"
              value={form.line1}
              onChange={(e) => setForm({ ...form, line1: e.target.value })}
              className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                required
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="State"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="PIN Code"
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="pt-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-iron-800">Payment Method</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3 border font-mono text-xs uppercase tracking-wider ${
                    paymentMethod === 'razorpay'
                      ? 'bg-iron-900 text-parchment-50 border-iron-900'
                      : 'bg-parchment-100 text-iron-800 border-parchment-300'
                  }`}
                >
                  Razorpay (UPI / Card)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 border font-mono text-xs uppercase tracking-wider ${
                    paymentMethod === 'cod'
                      ? 'bg-iron-900 text-parchment-50 border-iron-900'
                      : 'bg-parchment-100 text-iron-800 border-parchment-300'
                  }`}
                >
                  Cash on Delivery
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-parchment-50 border border-parchment-300 p-6 space-y-4 h-fit">
            <h2 className="font-serif text-xl font-bold text-iron-900">Satchel Ledger</h2>
            <div className="space-y-3 border-b border-parchment-300 pb-4">
              {items.map((item) => (
                <div key={`${item.productId}-${item.finish}`} className="flex justify-between text-sm">
                  <div>
                    <p className="font-medium text-iron-900">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="font-mono text-[10px] text-brass-600 uppercase">{item.finish}</p>
                  </div>
                  <span className="font-mono">{formatPaise(item.unitPricePaise * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span>Merchandise (GST Incl.)</span>
                <span>{formatPaise(subtotalPaise)}</span>
              </div>
              <div className="flex justify-between">
                <span>Crate Shipping</span>
                <span>{shippingPaise === 0 ? 'Complimentary' : formatPaise(shippingPaise)}</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-parchment-300 text-iron-900">
                <span>Total</span>
                <span>{formatPaise(totalPaise)}</span>
              </div>
            </div>

            <button type="submit" disabled={loading} className="workshop-btn-primary w-full">
              {loading ? 'Processing...' : 'Confirm & Place Order'}
            </button>

            <p className="font-mono text-[10px] text-iron-700 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-patina-600" />
              Server-verified totals &amp; HMAC-signed Razorpay checkout
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
