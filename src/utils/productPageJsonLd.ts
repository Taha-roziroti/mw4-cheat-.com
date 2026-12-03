import { CLOUD_DMA_CHECKOUT, MAIN_PRODUCT_CHECKOUT, cloudDmaOffer, mainProductOffers } from '../data/productCatalog';
export type CheckoutProductKind = 'main-product' | 'cloud-dma' | 'hwid-spoofer';
import { PRODUCT_ID, SITE_URL } from '../data/site';
import { productSchema } from './schema';

const LISTED_PRODUCT_PAGES: Record<string, { name: string; sku: string; offerUrl: string }> = {
  '/': {
    name: 'Enshrouded cheats for PC',
    sku: 'enshrouded-cheats',
    offerUrl: MAIN_PRODUCT_CHECKOUT,
  },
  '/pricing/': {
    name: 'Enshrouded cheats',
    sku: 'enshrouded-cheats-license',
    offerUrl: MAIN_PRODUCT_CHECKOUT,
  },
  '/cloud-dma/': {
    name: 'Enshrouded Cloud DMA',
    sku: 'enshrouded-cloud-dma',
    offerUrl: CLOUD_DMA_CHECKOUT,
  },
};

/** Product node with the published Zadeyo prices only. */
export function productJsonLdForRoute(
  route: string,
  _name: string,
  description: string,
  _checkout: CheckoutProductKind,
): Record<string, unknown> | null {
  const spec = LISTED_PRODUCT_PAGES[route];
  if (!spec) return null;

  const offers =
    route === '/cloud-dma/'
      ? [{ name: cloudDmaOffer.name, priceUsd: cloudDmaOffer.priceUsd, url: cloudDmaOffer.url }]
      : mainProductOffers.map((offer) => ({
          name: offer.name,
          priceUsd: offer.priceUsd,
          url: offer.url,
        }));

  return productSchema({
    name: spec.name,
    description,
    url: route,
    offerUrl: spec.offerUrl,
    sku: spec.sku,
    productId: route === '/' ? PRODUCT_ID : `${SITE_URL}${route}#product`,
    offers,
  });
}
