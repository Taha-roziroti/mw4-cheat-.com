import { checkoutPath, PRIMARY_CHECKOUT_PATH, type CheckoutProduct } from '../config/checkout';

const AFFILIATE_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

function normalizeSlug(slug: string): string {
  return slug.endsWith('/') ? slug : `${slug}/`;
}

/** Product pages skip the chooser and open that product. */
export function isDirectCheckoutSlug(slug: string): boolean {
  const normalized = normalizeSlug(slug);
  return normalized.includes('cloud-dma') || normalized.includes('hwid-spoofer');
}

export function affiliateHrefForContentSlug(slug: string): string {
  if (isDirectCheckoutSlug(slug)) {
    return checkoutPath(checkoutProductForSlug(slug));
  }
  return PRIMARY_CHECKOUT_PATH;
}

export function injectAffiliateLinks(markdownBody: string, slug: string): string {
  const href = affiliateHrefForContentSlug(slug);
  return markdownBody.split(AFFILIATE_PLACEHOLDER).join(href);
}

/** Content HTML is compiled ahead of render, so the token has to be replaced there too. */
export function injectAffiliateLinksInEntry<T extends { body?: string; rendered?: { html?: string } }>(
  entry: T,
  slug: string,
): T {
  const href = affiliateHrefForContentSlug(slug);
  const swap = (value: string) => value.split(AFFILIATE_PLACEHOLDER).join(href);
  const rendered = entry.rendered?.html
    ? { ...entry.rendered, html: swap(entry.rendered.html) }
    : entry.rendered;
  return {
    ...entry,
    body: entry.body ? swap(entry.body) : entry.body,
    rendered,
  };
}

export function checkoutProductForSlug(slug: string): CheckoutProduct {
  const normalized = normalizeSlug(slug);
  if (normalized.includes('cloud-dma')) return 'cloudDma';
  if (normalized.includes('hwid-spoofer')) return 'hwidSpoofer';
  return 'mainProduct';
}

/** Sidebar / panel product id for Markdown SEO pages (null → show hub chooser). */
export function checkoutPanelProductId(slug: string): 'main-product' | 'cloud-dma' | 'hwid-spoofer' | null {
  const normalized = normalizeSlug(slug);
  if (normalized.includes('cloud-dma')) return 'cloud-dma';
  if (normalized.includes('hwid-spoofer')) return 'hwid-spoofer';
  return null;
}