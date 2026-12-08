/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'mw4-cheat.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = ['/', '/mw4-cheats/'];

/** Canonical MW4 SEO pages included in sitemap.xml (18-page map). */
export const INDEXABLE_SEO_ROUTES = [
  '/',
  '/mw4-cheats/',
  '/hwid-spoofer/',
  '/cloud-dma/',
  '/skin-changer-cheats/',
  '/game-accounts/',
  '/blog/mw4-cheat-features/',
  '/blog/mw4-cheat-setup-guide/',
  '/blog/mw4-esp-explained/',
  '/blog/mw4-ricochet-detection/',
  '/forum/mw4-cheat-compatibility/',
  '/forum/mw4-cheat-detection/',
  '/forum/mw4-cheat-troubleshooting/',
  '/faq/',
  '/support/',
];

/** Unique gameplay/menu still per indexable route (sitemap image namespace). */
const SITEMAP_IMAGE_FILES = {
  '/': '/images/gameplay/mw4-gameplay-esp-xylo.webp',
  '/mw4-cheats/': '/images/gameplay/mw4-gameplay-esp-xylo.webp',
  '/hwid-spoofer/': '/images/gameplay/mw4-zadeyo-misc-menu.webp',
  '/cloud-dma/': '/images/gameplay/mw4-gameplay-true-fox.webp',
  '/skin-changer-cheats/': '/images/gameplay/mw4-gameplay-xylo-2.webp',
  '/game-accounts/': '/images/gameplay/mw4-gameplay-anyway.webp',
  '/blog/mw4-cheat-features/': '/images/gameplay/mw4-zadeyo-visuals-menu.webp',
  '/blog/mw4-cheat-setup-guide/': '/images/gameplay/mw4-zadeyo-misc-menu.webp',
  '/blog/mw4-esp-explained/': '/images/gameplay/mw4-gameplay-esp-xylo.webp',
  '/blog/mw4-ricochet-detection/': '/images/gameplay/mw4-gameplay-true-fox.webp',
  '/forum/mw4-cheat-compatibility/': '/images/gameplay/mw4-gameplay-anyway.webp',
  '/forum/mw4-cheat-detection/': '/images/gameplay/mw4-gameplay-true-fox.webp',
  '/forum/mw4-cheat-troubleshooting/': '/images/gameplay/mw4-zadeyo-aimbot-menu.webp',
  '/faq/': '/images/gameplay/mw4-zadeyo-visuals-menu.webp',
  '/support/': '/images/gameplay/mw4-zadeyo-aimbot-menu.webp',
};

/** Unique image:title per indexable route (sitemap image namespace). */
const SITEMAP_IMAGE_TITLES = {
  '/': 'MW4 gameplay and MW4 cheat provider showcase',
  '/mw4-cheats/': 'MW4 cheats gameplay screenshot showing product overview',
  '/hwid-spoofer/': 'HWID Spoofer product artwork representing hardware identifiers',
  '/cloud-dma/': 'Cloud DMA virtualized software environment illustration',
  '/skin-changer-cheats/': 'Game cosmetic customization artwork showing weapon skins',
  '/game-accounts/': 'Ready-made gaming account product artwork',
  '/blog/mw4-cheat-features/': 'MW4 feature overview showing aiming and player visual elements',
  '/blog/mw4-cheat-setup-guide/': 'MW4 configuration artwork for 6v6 and DMZ profiles',
  '/blog/mw4-esp-explained/': 'MW4 player ESP illustration with boxes and health indicators',
  '/blog/mw4-ricochet-detection/': 'RICOCHET anti-cheat informational guide artwork',
  '/forum/mw4-cheat-compatibility/': 'MW4 cheats compatibility discussion artwork',
  '/forum/mw4-cheat-detection/': 'MW4 cheat detection community thread artwork',
  '/forum/mw4-cheat-troubleshooting/': 'MW4 troubleshooting community thread artwork',
  '/faq/': 'Gaming software frequently asked questions illustration',
  '/support/': 'Gaming software customer support illustration',
};

/** Google sitemap image namespace entries — every INDEXABLE_SEO_ROUTES URL gets ≥1 image. */
export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  const out = {};
  for (const route of INDEXABLE_SEO_ROUTES) {
    const title =
      SITEMAP_IMAGE_TITLES[route] ??
      `MW4 cheat provider page at ${route.replace(/\//g, ' ').trim()}`;
    const file = SITEMAP_IMAGE_FILES[route] ?? '/images/gameplay/mw4-gameplay-esp-xylo.webp';
    out[route] = [image(file, title)];
  }
  return out;
}