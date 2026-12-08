import type { CheckoutProductId } from '../components/checkout/CheckoutProductPicker.astro';
import { checkoutPath } from '../config/checkout';
import { productSchema } from './schema';

const LISTED_PRODUCT_PAGES = new Set(['/mw4-cheats/']);

export function productJsonLdForRoute(
  route: string,
  name: string,
  description: string,
  _checkout: CheckoutProductId,
): Record<string, unknown> | null {
  if (!LISTED_PRODUCT_PAGES.has(route)) return null;

  return productSchema({
    name,
    description,
    url: route,
    offerUrl: checkoutPath('mainProduct'),
    sku: 'mw4-cheats',
    omitOffers: true,
  });
}