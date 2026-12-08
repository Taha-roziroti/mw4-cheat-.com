/** Canonical SEO / site identity — host from config/site.mjs. */

import { SITE_HOST as CANONICAL_HOST, SITE_URL as CANONICAL_URL, buildSitemapImages } from '../../config/site.mjs';
import { PLACEHOLDER_COPY } from './placeholders';

export const SITE_HOST = CANONICAL_HOST;
export const SITE_URL = CANONICAL_URL;

export const SITE_NAME = PLACEHOLDER_COPY.siteName;
export const SITE_BRAND = SITE_NAME;
export const SUPPORT_EMAIL = `support@${SITE_HOST}`;

export const PRODUCT_BASE = '/';
export const TITLE_PREFIX = PLACEHOLDER_COPY.title;

export const PRODUCT_ID = `${SITE_URL}/#product`;

export const SITE_PURPOSE = '[Site description]';

export const SITE_ABOUT = ['Product guides', 'Feature pages', 'Checkout paths', 'Support', 'Windows PC'] as const;

export const LISTED_PRICES = {
  monthlyUsd: 0,
  lifetimeUsd: 0,
  cloudDmaLifetimeUsd: 0,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': '[Home SEO intent]',
  '/feature-a/': '[Feature A SEO intent]',
  '/feature-b/': '[Feature B SEO intent]',
  '/pricing/': '[Pricing SEO intent]',
  '/addon/': '[Add-on SEO intent]',
  '/utility/': '[Utility SEO intent]',
  '/requirements/': '[Requirements SEO intent]',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/pricing/': og('pricing.jpg'),
  '/feature-a/': og('default.jpg'),
  '/feature-b/': og('default.jpg'),
  '/requirements/': og('requirements.jpg'),
  '/utility/': og('default.jpg'),
  '/trainer-alternatives/': og('default.jpg'),
  '/addon/': og('cloud-dma.jpg'),
  '/faq/': og('faq.jpg'),
  '/guides/system-requirements/': og('requirements.jpg'),
  '/guides/cloud-dma-setup/': og('cloud-dma-setup.jpg'),
  default: og('default.jpg'),
};

export function ogImageForPath(pathname: string): string {
  const path = pathname.endsWith('/') || pathname === '' ? pathname || '/' : `${pathname}/`;
  return OG_IMAGES[path] ?? OG_IMAGES.default!;
}

export const SITEMAP_IMAGES = buildSitemapImages(SITE_URL) as Record<string, { loc: string; title: string }[]>;

/**
 * Legacy paths (sync with scripts/verify-redirects.mjs).
 */
export const KEYWORD_REDIRECTS: [string, string][] = [
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/blog', '/'],
  ['/blog/', '/'],
  ['/cloud-dma-setup', '/cloud-dma/'],
  ['/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/cloud-dma-setup', '/cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/system-requirements', '/requirements/'],
  ['/guides/system-requirements/', '/requirements/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];