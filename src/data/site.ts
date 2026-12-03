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

export const SITE_PURPOSE = 'Independent affiliate notes on Enshrouded cheat software for Windows PC. Not affiliated with Keen Games.';

export const SITE_ABOUT = ['Product guides', 'Feature pages', 'Checkout paths', 'Support', 'Windows PC'] as const;

export const LISTED_PRICES = {
  monthlyUsd: 0,
  lifetimeUsd: 0,
  cloudDmaLifetimeUsd: 0,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'Buy Enshrouded cheats',
  '/features/': 'Enshrouded ESP',
  '/aim/': 'Enshrouded aimbot',
  '/pricing/': 'Enshrouded cheats price',
  '/cloud-dma/': 'Enshrouded Cloud DMA',
  '/system-requirements/': 'Enshrouded system requirements',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/pricing/': og('pricing.jpg'),
  '/features/': og('default.jpg'),
  '/aim/': og('default.jpg'),
  '/review/': og('default.jpg'),
  '/trainer-alternatives/': og('default.jpg'),
  '/cloud-dma/': og('cloud-dma.jpg'),
  '/system-requirements/': og('requirements.jpg'),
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
 * Canonical Cloud DMA guide: /cloud-dma/. Old setup URLs redirect there.
 */
export const KEYWORD_REDIRECTS: [string, string][] = [
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/hwid-spoofer', '/'],
  ['/hwid-spoofer/', '/'],
  ['/blog', '/'],
  ['/blog/', '/'],
  ['/cloud-dma-setup', '/cloud-dma/'],
  ['/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/cloud-dma-setup', '/cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/system-requirements', '/system-requirements/'],
  ['/guides/system-requirements/', '/system-requirements/'],
  ['/enshrouded-esp', '/features/'],
  ['/enshrouded-esp/', '/features/'],
  ['/enshrouded-aimbot', '/aim/'],
  ['/enshrouded-aimbot/', '/aim/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];
