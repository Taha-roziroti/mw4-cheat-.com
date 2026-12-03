/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'example.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial and feature URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = [
  '/',
  '/aim/',
  '/features/',
  '/pricing/',
  '/cloud-dma/',
  '/system-requirements/',
];

/** Google sitemap image namespace entries. */
export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  return {
    '/': [image('/images/hero/enshrouded-party.webp', 'Enshrouded party illustration')],
    '/aim/': [image('/images/showcase/aim-menu.webp', 'Enshrouded aimbot menu')],
    '/features/': [image('/images/showcase/esp-menu.webp', 'Enshrouded visuals menu')],
    '/pricing/': [image('/images/showcase/world-menu.webp', 'Enshrouded world menu')],
    '/cloud-dma/': [image('/images/showcase/cloud-menu.webp', 'Cloud DMA and stream-proof menu')],
    '/system-requirements/': [image('/images/hero/enshrouded-party.webp', 'Enshrouded party illustration')],
  };
}
