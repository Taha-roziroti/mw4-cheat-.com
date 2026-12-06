import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';

export const PRIMARY_PREVIEW_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.slice(0, 6).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Image',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

export const PAGE_PREVIEW: Record<string, string> = {
  '/r6-esp/': SHOWCASE_SHOTS[4]!.src,
  '/r6-aimbot/': SHOWCASE_SHOTS[7]!.src,
  '/cloud-dma/': SHOWCASE_SHOTS[10]!.src,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/r6-esp/': SHOWCASE_SHOTS[4]!.alt,
  '/r6-aimbot/': SHOWCASE_SHOTS[7]!.alt,
  '/cloud-dma/': SHOWCASE_SHOTS[10]!.alt,
};
