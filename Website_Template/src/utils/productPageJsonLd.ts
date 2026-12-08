import type { CheckoutProductId } from '../components/checkout/CheckoutProductPicker.astro';
import { AFFILIATE_LINK_PLACEHOLDER } from '../data/placeholders';
import { productSchema } from './schema';

const LISTED_PRODUCT_PAGES = new Set(['/', '/cloud-dma/']);

/** Product node for pages that publish a price. */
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
    offerUrl: AFFILIATE_LINK_PLACEHOLDER,
    sku: '[SKU placeholder]',
    omitOffers: true,
  });
}