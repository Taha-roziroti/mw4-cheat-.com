/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'example.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial and feature URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = [
  '/',
  '/r6-esp/',
  '/r6-aimbot/',
  '/r6-cheat-pricing/',
  '/cloud-dma/',
  '/hwid-spoofer/',
  '/r6-cheat-requirements/',
];

/** Google sitemap image namespace entries. */
export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  return {
    '/': [
      image(
        '/images/showcase/dining-hall-player-skeletons.webp',
        'Rainbow Six Siege cheat interface showing red player skeleton boxes on 1F Dining Hall',
      ),
    ],
    '/r6-esp/': [
      image(
        '/images/showcase/scope-side-entrance-box.webp',
        'R6 ESP screenshot showing a purple box and red skeleton on an operator seen through a scope',
      ),
    ],
    '/r6-aimbot/': [
      image(
        '/images/showcase/aimbot-settings-menu.webp',
        'Rainbow Six Siege aimbot settings showing Enable Aimbot, smoothness 54, FOV 8 degrees, and Head selected',
      ),
    ],
    '/r6-cheat-pricing/': [image('/images/showcase/placeholder-16x9.webp', 'Image placeholder')],
    '/cloud-dma/': [
      image(
        '/images/showcase/cloud-dma-status-panel.webp',
        'Cloud DMA status panel showing Cloud DMA and AWS marked connected beside misc key and toggle rows',
      ),
    ],
    '/hwid-spoofer/': [image('/images/showcase/placeholder-16x9.webp', 'Image placeholder')],
    '/r6-cheat-requirements/': [image('/images/showcase/placeholder-16x9.webp', 'Image placeholder')],
  };
}
