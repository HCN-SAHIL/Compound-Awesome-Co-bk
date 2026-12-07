export interface CartLineInput {
  productId: string;
  variantId?: string | null;
  quantity: number;
  unitPricePaise: number;
  variantDeltaPaise?: number;
  gstRateBps: number;
  gstInclusive: boolean;
}

export interface OrderPricingSummary {
  subtotalPaise: number;
  discountPaise: number;
  taxPaise: number;
  shippingPaise: number;
  totalPaise: number;
}

export function calculateServerOrderTotals(
  lines: CartLineInput[],
  discountPaise = 0,
  freeShippingThresholdPaise = 199900,
  flatShippingPaise = 12000
): OrderPricingSummary {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new Error('Cart cannot be empty');
  }

  let subtotalPaise = 0;
  let taxPaise = 0;

  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
      throw new Error(`Invalid quantity for product ${line.productId}`);
    }
    const unit = line.unitPricePaise + (line.variantDeltaPaise ?? 0);
    if (unit < 0) throw new Error('Invalid negative unit price');

    const lineGross = unit * line.quantity;
    subtotalPaise += lineGross;

    if (line.gstInclusive) {
      const base = Math.round(lineGross / (1 + line.gstRateBps / 10000));
      taxPaise += lineGross - base;
    } else {
      taxPaise += Math.round((lineGross * line.gstRateBps) / 10000);
    }
  }

  const safeDiscount = Math.max(0, Math.min(discountPaise, subtotalPaise));
  const netMerchandise = subtotalPaise - safeDiscount;
  const shippingPaise = netMerchandise >= freeShippingThresholdPaise ? 0 : flatShippingPaise;
  const inclusiveAlready = lines.every((l) => l.gstInclusive);
  const totalPaise = inclusiveAlready
    ? netMerchandise + shippingPaise
    : netMerchandise + taxPaise + shippingPaise;

  return {
    subtotalPaise,
    discountPaise: safeDiscount,
    taxPaise,
    shippingPaise,
    totalPaise,
  };
}
