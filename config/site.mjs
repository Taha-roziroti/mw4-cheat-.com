/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'rust-cheats.org';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial and feature URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = [
  '/',
  '/rust-esp-cheats/',
  '/rust-aimbot/',
  '/rust-no-recoil/',
  '/rust-cheat-price/',
  '/cloud-dma-for-rust/',
  '/rust-hwid-spoofer/',
  '/rust-cheats-review/',
];

/** Google sitemap image namespace entries. */
export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  const slot = '/images/showcase/slot-16x9.svg';
  return {
    '/': [
      image(
        '/images/hero/rust-campfire-night.webp',
        'Shirtless Rust character in burlap pants standing beside a campfire in a dark forest at night, with the Rust logo in the corner.',
      ),
    ],
    '/rust-esp-cheats/': [
      image(slot, '[Image description] Rust ESP screenshot showing player and world visibility options'),
    ],
    '/rust-aimbot/': [
      image(slot, '[Image description] Rust aimbot interface showing FOV and smoothing settings'),
    ],
    '/rust-no-recoil/': [
      image(slot, '[Image description] Rust weapon settings interface showing recoil control options'),
    ],
    '/rust-cheat-price/': [
      image(slot, '[Image description] Rust cheat pricing comparison showing monthly and lifetime plans'),
    ],
    '/cloud-dma-for-rust/': [
      image(slot, '[Image description] Cloud DMA for Rust showing Hyper-V style setup requirements'),
    ],
    '/rust-hwid-spoofer/': [
      image(slot, '[Image description] Rust HWID spoofer product interface showing EAC compatibility detail'),
    ],
    '/rust-cheats-review/': [
      image(slot, '[Image description] Rust cheats review showing listed product feature categories'),
    ],
  };
}
