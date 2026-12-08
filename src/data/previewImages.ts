import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';

export const PRIMARY_PREVIEW_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? '[Card caption]',
  captionDesc: s.captionDesc ?? '[Image description]',
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

const preview = SHOWCASE_SHOTS[0]!.src;
const previewAlt = '[Image description]';

export const PAGE_PREVIEW: Record<string, string> = {
  '/feature-a/': preview,
  '/feature-b/': preview,
  '/cloud-dma/': preview,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/feature-a/': previewAlt,
  '/feature-b/': previewAlt,
  '/cloud-dma/': previewAlt,
};