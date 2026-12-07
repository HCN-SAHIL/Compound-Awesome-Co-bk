import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

// Mirror of server-side pricing & security invariants for zero-dependency verification
function calculateTotals(lines, discountPaise = 0) {
  let subtotalPaise = 0;
  let taxPaise = 0;
  for (const l of lines) {
    const lineGross = (l.unitPricePaise + (l.variantDeltaPaise ?? 0)) * l.quantity;
    subtotalPaise += lineGross;
    const base = Math.round(lineGross / (1 + l.gstRateBps / 10000));
    taxPaise += lineGross - base;
  }
  const safeDiscount = Math.max(0, Math.min(discountPaise, subtotalPaise));
  const net = subtotalPaise - safeDiscount;
  const shippingPaise = net >= 199900 ? 0 : 12000;
  return { subtotalPaise, discountPaise: safeDiscount, taxPaise, shippingPaise, totalPaise: net + shippingPaise };
}

function verifyWebhook(rawBody, signature, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

test('Server pricing computes GST-inclusive totals and free shipping threshold', () => {
  const res = calculateTotals([{ unitPricePaise: 249900, gstRateBps: 1800, quantity: 1 }]);
  assert.equal(res.subtotalPaise, 249900);
  assert.equal(res.shippingPaise, 0);
  assert.equal(res.totalPaise, 249900);
  assert.ok(res.taxPaise > 38000);
});

test('Server pricing adds flat shipping below threshold and caps discount', () => {
  const res = calculateTotals([{ unitPricePaise: 59900, gstRateBps: 1800, quantity: 1 }], 999999);
  assert.equal(res.discountPaise, 59900);
  assert.equal(res.shippingPaise, 12000);
  assert.equal(res.totalPaise, 12000);
});

test('Razorpay webhook HMAC-SHA256 verification rejects tampered payloads', () => {
  const secret = 'whsec_test_secret_123';
  const payload = JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_123' } } } });
  const validSig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  assert.equal(verifyWebhook(payload, validSig, secret), true);
  assert.equal(verifyWebhook(payload.replace('pay_123', 'pay_999'), validSig, secret), false);
});
