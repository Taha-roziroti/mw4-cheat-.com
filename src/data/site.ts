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
  monthlyUsd: 35,
  lifetimeUsd: 150,
  cloudDmaLifetimeUsd: 50,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'Rainbow Six Siege cheats',
  '/r6-esp/': 'R6 ESP cheat',
  '/r6-aimbot/': 'R6 aimbot',
  '/r6-cheat-pricing/': 'Rainbow Six Siege cheat price',
  '/cloud-dma/': 'Cloud DMA software',
  '/hwid-spoofer/': 'R6 HWID spoofer',
  '/r6-cheat-requirements/': 'R6 cheat setup requirements',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/r6-cheat-pricing/': og('pricing.jpg'),
  '/r6-esp/': og('default.jpg'),
  '/r6-aimbot/': og('default.jpg'),
  '/r6-cheat-requirements/': og('requirements.jpg'),
  '/hwid-spoofer/': og('default.jpg'),
  '/trainer-alternatives/': og('default.jpg'),
  '/cloud-dma/': og('cloud-dma.jpg'),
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
  ['/guides/system-requirements', '/r6-cheat-requirements/'],
  ['/guides/system-requirements/', '/r6-cheat-requirements/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];
