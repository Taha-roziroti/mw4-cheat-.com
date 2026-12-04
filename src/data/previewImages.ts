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

/** One primary still per money page (Step 1 placement). Pricing has no matching UI still. */
export const PAGE_PREVIEW: Record<string, string> = {
  '/rust-esp-cheats/': SHOWCASE_SHOTS[4]!.src,
  '/rust-aimbot/': SHOWCASE_SHOTS[7]!.src,
  '/rust-no-recoil/': SHOWCASE_SHOTS[8]!.src,
  '/cloud-dma-for-rust/': SHOWCASE_SHOTS[2]!.src,
  '/rust-hwid-spoofer/': SHOWCASE_SHOTS[9]!.src,
  '/rust-cheats-review/': SHOWCASE_SHOTS[10]!.src,
  '/trainer-alternatives/': SHOWCASE_SHOTS[0]!.src,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/rust-esp-cheats/': SHOWCASE_SHOTS[4]!.alt,
  '/rust-aimbot/': SHOWCASE_SHOTS[7]!.alt,
  '/rust-no-recoil/': SHOWCASE_SHOTS[8]!.alt,
  '/cloud-dma-for-rust/': SHOWCASE_SHOTS[2]!.alt,
  '/rust-hwid-spoofer/': SHOWCASE_SHOTS[9]!.alt,
  '/rust-cheats-review/': SHOWCASE_SHOTS[10]!.alt,
  '/trainer-alternatives/': SHOWCASE_SHOTS[0]!.alt,
};
