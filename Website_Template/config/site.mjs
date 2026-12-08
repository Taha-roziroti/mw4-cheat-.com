/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'example.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial and feature URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = [
  '/',
  '/feature-a/',
  '/feature-b/',
  '/pricing/',
  '/addon/',
  '/utility/',
  '/requirements/',
];

/** Google sitemap image namespace entries. */
export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  return {
    '/': [image('/images/showcase/placeholder-16x9.webp', '[Image description]')],
    '/feature-a/': [image('/images/showcase/placeholder-16x9.webp', '[Image description]')],
    '/feature-b/': [image('/images/showcase/placeholder-16x9.webp', '[Image description]')],
    '/addon/': [image('/images/showcase/placeholder-16x9.webp', '[Image description]')],
  };
}