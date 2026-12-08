/** Canonical SEO / site identity — host from config/site.mjs. */

import { SITE_HOST as CANONICAL_HOST, SITE_URL as CANONICAL_URL, buildSitemapImages } from '../../config/site.mjs';
import { PLACEHOLDER_COPY } from './placeholders';

export const SITE_HOST = CANONICAL_HOST;
export const SITE_URL = CANONICAL_URL;

export const SITE_NAME = PLACEHOLDER_COPY.siteName;
export const SITE_BRAND = SITE_NAME;
export const SUPPORT_EMAIL = `support@${SITE_HOST}`;

export const PRODUCT_BASE = '/mw4-cheats/';
export const TITLE_PREFIX = PLACEHOLDER_COPY.title;

export const PRODUCT_ID = `${SITE_URL}/#product`;

export const SITE_PURPOSE =
  'MW4 cheat provider guides, product pages, and community discussions for US PC players researching Modern Warfare 4 software.';

export const SITE_ABOUT = [
  'Modern Warfare 4 cheats',
  'MW4 setup guides',
  'RICOCHET information',
  'Community forum',
  'Windows PC',
  'HWID Spoofer',
] as const;

export const LISTED_PRICES = {
  monthlyUsd: 0,
  lifetimeUsd: 0,
  cloudDmaLifetimeUsd: 0,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'MW4 cheat provider, aimbot, ESP, radar',
  '/mw4-cheats/': 'MW4 cheats, aimbot, ESP, DMZ loot',
  '/best-mw4-cheats/': 'best MW4 cheats comparison',
  '/hwid-spoofer/': 'HWID spoofer, hardware identifiers',
  '/cloud-dma/': 'Cloud DMA, Hyper-V infrastructure',
  '/skin-changer-cheats/': 'skin changer, weapon cosmetics',
  '/game-accounts/': 'game accounts, ranked and leveled',
  '/blog/': 'MW4 cheat guides',
  '/blog/mw4-cheat-features/': 'MW4 cheat features, aimbot and ESP',
  '/blog/mw4-cheat-setup-guide/': 'MW4 cheat setup, saved configurations',
  '/blog/mw4-esp-explained/': 'MW4 ESP, player visuals and radar',
  '/blog/mw4-ricochet-detection/': 'RICOCHET detection information',
  '/forum/': 'MW4 cheat community, setup and patches',
  '/forum/mw4-cheat-compatibility/': 'MW4 cheats compatibility, game modes',
  '/forum/mw4-cheat-detection/': 'MW4 cheat detection, RICOCHET discussion',
  '/forum/mw4-cheat-troubleshooting/': 'MW4 cheats troubleshooting',
  '/faq/': 'MW4 cheats FAQ, features and support',
  '/support/': 'product support, Discord assistance',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/mw4-cheats/': og('pricing.jpg'),
  '/hwid-spoofer/': og('requirements.jpg'),
  '/cloud-dma/': og('cloud-dma.jpg'),
  '/skin-changer-cheats/': og('default.jpg'),
  '/game-accounts/': og('default.jpg'),
  '/best-mw4-cheats/': og('default.jpg'),
  '/blog/': og('default.jpg'),
  '/blog/mw4-cheat-features/': og('default.jpg'),
  '/blog/mw4-cheat-setup-guide/': og('cloud-dma-setup.jpg'),
  '/blog/mw4-esp-explained/': og('default.jpg'),
  '/blog/mw4-ricochet-detection/': og('default.jpg'),
  '/faq/': og('faq.jpg'),
  '/forum/': og('default.jpg'),
  '/forum/mw4-cheat-compatibility/': og('default.jpg'),
  '/forum/mw4-cheat-detection/': og('default.jpg'),
  '/forum/mw4-cheat-troubleshooting/': og('default.jpg'),
  '/support/': og('default.jpg'),
  '/trainer-alternatives/': og('default.jpg'),
  default: og('default.jpg'),
};

export function ogImageForPath(pathname: string): string {
  const path = pathname.endsWith('/') || pathname === '' ? pathname || '/' : `${pathname}/`;
  return OG_IMAGES[path] ?? OG_IMAGES.default!;
}

export const SITEMAP_IMAGES = buildSitemapImages(SITE_URL) as Record<string, { loc: string; title: string }[]>;

export const KEYWORD_REDIRECTS: [string, string][] = [
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/cloud-dma-setup', '/blog/mw4-cheat-setup-guide/'],
  ['/cloud-dma-setup/', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/cloud-dma-setup', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/cloud-dma-setup/', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/system-requirements', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/system-requirements/', '/blog/mw4-cheat-setup-guide/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];