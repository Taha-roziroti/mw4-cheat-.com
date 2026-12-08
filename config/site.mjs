/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'mw4-cheat.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = ['/', '/mw4-cheats/', '/best-mw4-cheats/'];

/** Canonical MW4 SEO pages included in sitemap.xml (18-page map). */
export const INDEXABLE_SEO_ROUTES = [
  '/',
  '/mw4-cheats/',
  '/hwid-spoofer/',
  '/cloud-dma/',
  '/skin-changer-cheats/',
  '/game-accounts/',
  '/best-mw4-cheats/',
  '/blog/',
  '/blog/mw4-cheat-features/',
  '/blog/mw4-cheat-setup-guide/',
  '/blog/mw4-esp-explained/',
  '/blog/mw4-ricochet-detection/',
  '/forum/',
  '/forum/mw4-cheat-compatibility/',
  '/forum/mw4-cheat-detection/',
  '/forum/mw4-cheat-troubleshooting/',
  '/faq/',
  '/support/',
];

const SITEMAP_PLACEHOLDER = '/images/showcase/placeholder-16x9.webp';

/** Unique image:title per indexable route (sitemap image namespace). */
const SITEMAP_IMAGE_TITLES = {
  '/': 'MW4 gameplay and MW4 cheat provider showcase',
  '/mw4-cheats/': 'MW4 cheats gameplay screenshot showing product overview',
  '/hwid-spoofer/': 'HWID Spoofer product artwork representing hardware identifiers',
  '/cloud-dma/': 'Cloud DMA virtualized software environment illustration',
  '/skin-changer-cheats/': 'Game cosmetic customization artwork showing weapon skins',
  '/game-accounts/': 'Ready-made gaming account product artwork',
  '/best-mw4-cheats/': 'MW4 cheat feature comparison showing evaluation criteria',
  '/blog/': 'Modern Warfare 4 informational blog artwork',
  '/blog/mw4-cheat-features/': 'MW4 feature overview showing aiming and player visual elements',
  '/blog/mw4-cheat-setup-guide/': 'MW4 configuration artwork for 6v6 and DMZ profiles',
  '/blog/mw4-esp-explained/': 'MW4 player ESP illustration with boxes and health indicators',
  '/blog/mw4-ricochet-detection/': 'RICOCHET anti-cheat informational guide artwork',
  '/forum/': 'MW4 community forum discussion banner',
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
    out[route] = [image(SITEMAP_PLACEHOLDER, title)];
  }
  return out;
}