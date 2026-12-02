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
  'Deadlock cheat guides for features, prices, Cloud DMA, and Windows setup.';

export const SITE_ABOUT = ['Product guides', 'Feature pages', 'Checkout paths', 'Support', 'Windows PC'] as const;

export const LISTED_PRICES = {
  monthlyUsd: 35,
  lifetimeUsd: 150,
  cloudDmaLifetimeUsd: 50,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'Product guides',
  '/deadlock-cheats-price/': 'Pricing placeholder',
  '/deadlock-esp/': 'Features placeholder',
  '/cloud-dma/': 'Cloud DMA requirements',
  '/system-requirements/': 'Windows and Hyper-V requirements',
  '/faq/': 'FAQ placeholder',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/deadlock-cheats-price/': og('pricing.jpg'),
  '/deadlock-esp/': og('default.jpg'),
  '/cloud-dma/': og('cloud-dma.jpg'),
  '/system-requirements/': og('requirements.jpg'),
  '/faq/': og('faq.jpg'),
  '/fragpunk-esp/': og('default.jpg'),
  '/fragpunk-aimbot/': og('default.jpg'),
  '/fragpunk-triggerbot/': og('default.jpg'),
  '/fragpunk-competitive/': og('default.jpg'),
  '/best-fragpunk-cheats/': og('pricing.jpg'),
  '/cloud-dma-fragpunk/': og('cloud-dma.jpg'),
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
 * Legacy keyword paths (sync with scripts/verify-redirects.mjs).
 * Canonical Cloud DMA guide: /cloud-dma/. Canonical requirements guide: /system-requirements/.
 */
export const KEYWORD_REDIRECTS: [string, string][] = [
  ['/pricing', '/deadlock-cheats-price/'],
  ['/pricing/', '/deadlock-cheats-price/'],
  ['/guides/borderlands-3-cheat-system-requirements', '/system-requirements/'],
  ['/guides/borderlands-3-cheat-system-requirements/', '/system-requirements/'],
  ['/guides/system-requirements', '/system-requirements/'],
  ['/guides/system-requirements/', '/system-requirements/'],
  ['/cloud-dma-setup', '/cloud-dma/'],
  ['/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/cloud-dma-setup', '/cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma/'],
  ['/cloud-dma-fragpunk', '/cloud-dma/'],
  ['/cloud-dma-fragpunk/', '/cloud-dma/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
  ['/dota-2-vac-ban-risk', '/deadlock-cheats-price/'],
  ['/dota-2-vac-ban-risk/', '/deadlock-cheats-price/'],
  ['/dota-2-maphack', '/deadlock-esp/'],
  ['/dota-2-maphack/', '/deadlock-esp/'],
  ['/dota-2-hero-esp', '/deadlock-esp/'],
  ['/dota-2-hero-esp/', '/deadlock-esp/'],
  ['/dota-2-scripts', '/deadlock-esp/'],
  ['/dota-2-scripts/', '/deadlock-esp/'],
  ['/dota-2-cheats-review', '/deadlock-cheats-price/'],
  ['/dota-2-cheats-review/', '/deadlock-cheats-price/'],
  ['/arena-breakout-infinite-esp/', '/deadlock-esp/'],
  ['/arena-breakout-infinite-aimbot/', '/deadlock-aimbot/'],
  ['/arc-raiders-esp/', '/deadlock-esp/'],
  ['/arc-raiders-aimbot/', '/deadlock-aimbot/'],
];