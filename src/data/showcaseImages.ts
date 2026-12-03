/** Product stills used by the hero, feature cards, and page previews. */

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  caption?: string;
  captionDesc?: string;
}

const espSrc = '/images/showcase/esp-menu.webp';
const aimSrc = '/images/showcase/aim-menu.webp';
const worldSrc = '/images/showcase/world-menu.webp';
const cloudSrc = '/images/showcase/cloud-menu.webp';

const espAlt =
  'Enshrouded visuals menu with Shroud root and spire markers, a corner box, distance, a 180 m max distance, and a boss weak-point overlay';
const aimAlt =
  'Enshrouded aimbot menu with aimbot enabled, RMB and Mouse 4, smoothness 48, a 12 degree FOV, head bone, visible check on, and draw FOV off';
const worldAlt =
  'Enshrouded world menu with loot and item ESP, containers, names, distance, an entity corner box, skeleton, name, and health';
const cloudAlt =
  'Enshrouded menu with stream-proof on, Cloud DMA connected, and AWS connected';

function shot(src: string, alt: string, caption: string): ShowcaseShot {
  return { src, alt, caption, captionDesc: alt };
}

export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  shot(espSrc, espAlt, 'ESP'),
  shot(aimSrc, aimAlt, 'Aimbot'),
  shot(worldSrc, worldAlt, 'World'),
  shot(cloudSrc, cloudAlt, 'Cloud DMA'),
  shot(espSrc, espAlt, 'ESP'),
  shot(worldSrc, worldAlt, 'World'),
  shot(cloudSrc, cloudAlt, 'Cloud DMA'),
  shot(aimSrc, aimAlt, 'Aimbot'),
  shot(espSrc, espAlt, 'ESP'),
  shot(worldSrc, worldAlt, 'World'),
  shot(cloudSrc, cloudAlt, 'Cloud DMA'),
  shot(aimSrc, aimAlt, 'Aimbot'),
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 4).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Product',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/enshrouded-party.webp';
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/enshrouded-party.webp';
