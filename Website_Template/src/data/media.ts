import { SHOWCASE_SHOTS } from './showcaseImages';

/** Homepage gallery — indices 4–7 (distinct from hero slider 0–3 and bento 8–11). */
export const PRODUCT_PREVIEW_GALLERY = SHOWCASE_SHOTS.slice(4, 8).map((shot) => ({
  src: shot.src,
  alt: shot.alt,
}));

/** Product catalog hub — indices 0–2 (not used on homepage sections). */
export const PRODUCT_HUB_SHOWCASE = SHOWCASE_SHOTS.slice(0, 3).map((shot) => ({
  src: shot.src,
  alt: shot.alt,
}));

/** Utilities comparison — indices 5, 7, 10 (DMA / training / squad context). */
export const UTILITIES_PAGE_SHOWCASE = [5, 7, 10].map((i) => {
  const shot = SHOWCASE_SHOTS[i]!;
  return { src: shot.src, alt: shot.alt };
});