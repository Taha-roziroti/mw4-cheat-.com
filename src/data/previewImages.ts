import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';

export const PRIMARY_PREVIEW_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.slice(0, 6).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? '[Card title]',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

/** One image slot per guide. */
export const PAGE_PREVIEW: Record<string, string> = {
  '/features/': SHOWCASE_SHOTS[8]!.src,
  '/aim/': SHOWCASE_SHOTS[7]!.src,
  '/pricing/': SHOWCASE_SHOTS[9]!.src,
  '/cloud-dma/': SHOWCASE_SHOTS[10]!.src,
  '/review/': SHOWCASE_SHOTS[6]!.src,
  '/trainer-alternatives/': SHOWCASE_SHOTS[5]!.src,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/features/':
    'Enshrouded visuals menu with Shroud root and spire markers, a corner box, distance, a 180 m max distance, and a boss weak-point overlay',
  '/aim/':
    'Enshrouded aimbot menu with aimbot enabled, RMB and Mouse 4, smoothness 48, a 12 degree FOV, head bone, visible check on, and draw FOV off',
  '/pricing/':
    'Enshrouded world menu with loot and item ESP, containers, names, distance, an entity corner box, skeleton, name, and health',
  '/cloud-dma/': 'Enshrouded menu with stream-proof on, Cloud DMA connected, and AWS connected',
  '/review/': 'Enshrouded menu with stream-proof on, Cloud DMA connected, and AWS connected',
  '/trainer-alternatives/':
    'Enshrouded world menu with loot and item ESP, containers, names, distance, an entity corner box, skeleton, name, and health',
};
