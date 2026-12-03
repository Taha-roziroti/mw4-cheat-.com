/**
 * Listed prices are placeholders until a real offer is connected.
 * Plan length is chosen at checkout.
 */

export const MONTHLY_ACCESS_DAYS = 30;

export type ProductPlanId = 'monthly' | 'lifetime' | 'onetime';

export interface ListedPrice {
  label: string;
  priceUsd: number;
}

export const LISTED_PRODUCT_PRICES: Record<string, ListedPrice[]> = {
  'main-product': [
    { label: '30 days', priceUsd: 35 },
    { label: 'Lifetime', priceUsd: 150 },
  ],
  'cloud-dma': [{ label: 'Unlimited', priceUsd: 50 }],
  'hwid-spoofer': [
    { label: '31 days', priceUsd: 50 },
    { label: 'Lifetime', priceUsd: 150 },
  ],
};

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd: number;
  priceNote: string;
}

export function listedPrices(productSlug: string): ListedPrice[] {
  return LISTED_PRODUCT_PRICES[productSlug] ?? LISTED_PRODUCT_PRICES['main-product']!;
}

export function fromPriceUsd(productSlug: string): number {
  const rows = listedPrices(productSlug);
  if (!rows.length) return 0;
  return Math.min(...rows.map((row) => row.priceUsd));
}

export function priceSummary(productSlug: string): string {
  return listedPrices(productSlug)
    .map((row) => `${row.label} $${row.priceUsd}`)
    .join(' · ');
}

export function formatPlanPrice(usd: number): string {
  if (usd <= 0) return 'At checkout';
  return `$${usd}`;
}

/** Display-only. Buy buttons must not append a plan query. */
export function getProductPlans(productSlug: string): ProductPlan[] {
  return listedPrices(productSlug).map((row) => ({
    id: row.label.toLowerCase().includes('life') ? 'lifetime' : 'monthly',
    label: row.label,
    priceUsd: row.priceUsd,
    priceNote: 'USD · chosen on checkout',
  }));
}
