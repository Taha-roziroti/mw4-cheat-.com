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
  return {
    '/': [
      image(
        '/images/hero/rust-campfire-night.webp',
        'Shirtless Rust character in burlap pants standing beside a campfire in a dark forest at night, with the Rust logo in the corner.',
      ),
      image(
        '/images/showcase/esp-fov-stone-base.webp',
        'Rust ESP over a stone base with blue player boxes, white skeletons, and a circular FOV indicator.',
      ),
    ],
    '/rust-esp-cheats/': [
      image(
        '/images/showcase/esp-courtyard.webp',
        'Rust player ESP in a courtyard with red silhouettes and distance labels on nearby players.',
      ),
    ],
    '/rust-aimbot/': [
      image(
        '/images/showcase/aim-sight-circle.webp',
        'Rust view through a holographic sight with a green skeleton ESP and red aim circle.',
      ),
    ],
    '/rust-no-recoil/': [
      image(
        '/images/showcase/skin-changer-weapons.webp',
        'Rust Skin Changer weapons tab showing AK skin options and a weapon preview panel.',
      ),
    ],
    '/rust-cheat-price/': [
      image(
        '/images/hero/rust-campfire-night.webp',
        'Shirtless Rust character in burlap pants standing beside a campfire in a dark forest at night, with the Rust logo in the corner.',
      ),
    ],
    '/cloud-dma-for-rust/': [
      image(
        '/images/showcase/cloud-dma-dashboard.webp',
        'Cloud DMA for Rust dashboard with ESP, Aimbot, and Misc feature cards over a forest base.',
      ),
    ],
    '/rust-hwid-spoofer/': [
      image(
        '/images/showcase/hwid-spoofer-overlay.webp',
        'Rust HWID Spoofer window overlaid on sunset gameplay with hardware spoof controls visible.',
      ),
    ],
    '/rust-cheats-review/': [
      image(
        '/images/showcase/esp-night-labels.webp',
        'Nighttime Rust ESP with a yellow skeleton box and item labels over a dark compound.',
      ),
    ],
  };
}
