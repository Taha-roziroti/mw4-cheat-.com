import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** Checkout targets. Duration is chosen on the partner page, not on this site. */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  mainProduct: 'main-product',
  cloudDma: 'cloud-dma',
  skinChanger: 'skin-changer',
  hwidSpoofer: 'hwid-spoofer',
  ugc: 'ugc',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** Final checkout URL for one product. Duration is chosen on that page, not here. */
export function checkoutPath(product: CheckoutProduct = 'mainProduct'): string {
  return CHECKOUT[product] ?? CHECKOUT.mainProduct;
}

/** Hub where visitors pick the main plan, Cloud DMA, or the HWID spoofer. */
export const CHECKOUT_HUB_PATH = '/go/';

/** Generic buy buttons open the product choice. Product pages use checkoutPath instead. */
export const PRIMARY_CHECKOUT_PATH = CHECKOUT_HUB_PATH;

export type CheckoutProductPageId =
  | 'main-product'
  | 'cloud-dma'
  | 'hwid-spoofer'
  | 'skin-changer'
  | 'game-accounts';

export function checkoutPathForProductId(product: CheckoutProductPageId): string {
  switch (product) {
    case 'cloud-dma':
      return checkoutPath('cloudDma');
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'skin-changer':
      return checkoutPath('skinChanger');
    case 'game-accounts':
      return checkoutPath('ugc');
    default:
      return checkoutPath('mainProduct');
  }
}

/** Map internal product slugs to checkout redirect paths. */
export function checkoutForSlug(slug: string): string {
  switch (slug) {
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'cloud-dma':
      return checkoutPath('cloudDma');
    case 'main-product':
      return checkoutPath('mainProduct');
    case 'lite':
    case 'pro':
    case 'elite':
    case 'unlock-all':
      return checkoutPath('mainProduct');
    case 'ugc':
    case 'account-recovery':
    default:
      return PRIMARY_CHECKOUT_PATH;
  }
}

/** Resolve blog CTA or legacy href values to internal checkout paths. */
export function resolveCheckoutHref(href: string): string {
  if (!href.startsWith('http')) {
    return href.startsWith('/') ? href : `/${href}`;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}?`) || href.startsWith(`${url}/`)) {
      return checkoutPath(product);
    }
  }

  if (href.includes('%2Fproducts%2Fcloud-dma') || href.includes('/products/cloud-dma')) {
    return checkoutPath('cloudDma');
  }
  if (href.includes('%2Fproducts%2Fskin-changer') || href.includes('/products/skin-changer')) {
    return checkoutPath('skinChanger');
  }
  if (href.includes('%2Fproducts%2Fhwid-spoofer') || href.includes('/products/hwid-spoofer')) {
    return checkoutPath('hwidSpoofer');
  }
  if (href.includes('%2Fproducts%2Fugc') || href.includes('/products/ugc')) {
    return checkoutPath('ugc');
  }

  return href;
}
