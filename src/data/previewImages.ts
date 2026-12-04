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
  '/rust-esp-cheats/': SHOWCASE_SHOTS[8]!.src,
  '/rust-aimbot/': SHOWCASE_SHOTS[7]!.src,
  '/rust-no-recoil/': SHOWCASE_SHOTS[9]!.src,
  '/rust-cheat-price/': SHOWCASE_SHOTS[9]!.src,
  '/cloud-dma-for-rust/': SHOWCASE_SHOTS[10]!.src,
  '/rust-hwid-spoofer/': SHOWCASE_SHOTS[6]!.src,
  '/rust-cheats-review/': SHOWCASE_SHOTS[0]!.src,
  '/trainer-alternatives/': SHOWCASE_SHOTS[5]!.src,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/rust-esp-cheats/': '[Image description] Rust ESP screenshot showing player and world visibility options',
  '/rust-aimbot/': '[Image description] Rust aimbot interface showing FOV and smoothing settings',
  '/rust-no-recoil/': '[Image description] Rust weapon settings interface showing recoil control options',
  '/rust-cheat-price/': '[Image description] Rust cheat pricing comparison showing monthly and lifetime plans',
  '/cloud-dma-for-rust/': '[Image description] Cloud DMA for Rust showing Hyper-V style setup requirements',
  '/rust-hwid-spoofer/': '[Image description] Rust HWID spoofer product interface showing EAC compatibility detail',
  '/rust-cheats-review/': '[Image description] Rust cheats review showing listed product feature categories',
  '/trainer-alternatives/': '[Image description] Rust cheats gameplay screenshot showing ESP overlay options',
};
