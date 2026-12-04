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

export const SITE_PURPOSE =
  'Independent affiliate notes on Rust cheat software for Windows PC. Not affiliated with Facepunch Studios.';

export const SITE_ABOUT = ['Product guides', 'Feature pages', 'Checkout paths', 'Support', 'Windows PC'] as const;

export const LISTED_PRICES = {
  monthlyUsd: 35,
  lifetimeUsd: 150,
  cloudDmaLifetimeUsd: 50,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'rust cheats',
  '/rust-esp-cheats/': 'rust esp cheats',
  '/rust-aimbot/': 'rust aimbot',
  '/rust-no-recoil/': 'rust no recoil cheat',
  '/rust-cheat-price/': 'rust cheat price',
  '/cloud-dma-for-rust/': 'cloud dma for rust',
  '/rust-hwid-spoofer/': 'rust hwid spoofer',
  '/rust-cheats-review/': 'rust cheats review',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/rust-cheat-price/': og('pricing.jpg'),
  '/rust-esp-cheats/': og('default.jpg'),
  '/rust-aimbot/': og('default.jpg'),
  '/rust-no-recoil/': og('default.jpg'),
  '/rust-cheats-review/': og('default.jpg'),
  '/rust-hwid-spoofer/': og('default.jpg'),
  '/trainer-alternatives/': og('default.jpg'),
  '/cloud-dma-for-rust/': og('cloud-dma.jpg'),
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
  ['/hwid-spoofer', '/rust-hwid-spoofer/'],
  ['/hwid-spoofer/', '/rust-hwid-spoofer/'],
  ['/blog', '/'],
  ['/blog/', '/'],
  ['/cloud-dma-setup', '/cloud-dma-for-rust/'],
  ['/cloud-dma-setup/', '/cloud-dma-for-rust/'],
  ['/guides/cloud-dma-setup', '/cloud-dma-for-rust/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma-for-rust/'],
  ['/guides/system-requirements', '/cloud-dma-for-rust/'],
  ['/guides/system-requirements/', '/cloud-dma-for-rust/'],
  ['/enshrouded-esp', '/rust-esp-cheats/'],
  ['/enshrouded-esp/', '/rust-esp-cheats/'],
  ['/enshrouded-aimbot', '/rust-aimbot/'],
  ['/enshrouded-aimbot/', '/rust-aimbot/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];
