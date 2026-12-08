import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';
import { GAMEPLAY_IMAGES } from './gameplayImages';

export const PRIMARY_PREVIEW_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'MW4 product preview',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

export const PAGE_PREVIEW: Record<string, string> = {
  '/mw4-cheats/': GAMEPLAY_IMAGES.espXylo,
  '/cloud-dma/': GAMEPLAY_IMAGES.trueFox,
  '/hwid-spoofer/': GAMEPLAY_IMAGES.zadeyoMisc,
  '/skin-changer-cheats/': GAMEPLAY_IMAGES.xylo2,
  '/game-accounts/': GAMEPLAY_IMAGES.anyway,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/mw4-cheats/': 'MW4 gameplay screenshot with ESP overlays',
  '/cloud-dma/': 'External MW4 client gameplay preview for Cloud DMA',
  '/hwid-spoofer/': 'MW4 software menu showing misc and utility settings',
  '/skin-changer-cheats/': 'MW4 gameplay screenshot highlighting loadout visuals',
  '/game-accounts/': 'MW4 match screenshot illustrating ready-to-play sessions',
};