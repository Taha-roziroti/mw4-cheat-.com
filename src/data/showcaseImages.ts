/** Neutral image slots used by the hero, feature cards, and page previews. */

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  caption?: string;
  captionDesc?: string;
}

/** One 16:9 placeholder per role so layout does not shift before real assets arrive. */
const slot = '/images/showcase/slot-16x9.svg';

const espAlt = '[Image description] Rust ESP screenshot showing player and world visibility options';
const aimAlt = '[Image description] Rust aimbot interface showing FOV and smoothing settings';
const worldAlt = '[Image description] Rust weapon settings interface showing recoil control options';
const cloudAlt = '[Image description] Cloud DMA for Rust showing Hyper-V style setup requirements';

function shot(alt: string, caption: string): ShowcaseShot {
  return { src: slot, alt, caption, captionDesc: alt };
}

export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  shot(espAlt, 'ESP'),
  shot(aimAlt, 'Aimbot'),
  shot(worldAlt, 'World'),
  shot(cloudAlt, 'Cloud DMA'),
  shot(espAlt, 'ESP'),
  shot(worldAlt, 'World'),
  shot(cloudAlt, 'Cloud DMA'),
  shot(aimAlt, 'Aimbot'),
  shot(espAlt, 'ESP'),
  shot(worldAlt, 'World'),
  shot(cloudAlt, 'Cloud DMA'),
  shot(aimAlt, 'Aimbot'),
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 4).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Product',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/rust-campfire-night.webp';
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/rust-campfire-night-1920.webp';
