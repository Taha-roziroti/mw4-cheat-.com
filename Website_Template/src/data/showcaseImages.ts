/** Product stills for the hero carousel, feature cards, and page previews. */

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  captionDesc?: string;
}

const PLACEHOLDER_SRC = '/images/showcase/placeholder-16x9.webp';

function shot(
  src: string,
  alt: string,
  caption: string,
  captionDesc: string,
  width: number,
  height: number,
): ShowcaseShot {
  return { src, alt, width, height, caption, captionDesc };
}

export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  shot(PLACEHOLDER_SRC, '[Image description]', '[Card caption]', '[Card caption detail]', 1024, 576),
  shot(PLACEHOLDER_SRC, '[Image description]', '[Card caption two]', '[Card caption detail two]', 1024, 576),
  shot(PLACEHOLDER_SRC, '[Image description]', '[Card caption three]', '[Card caption detail three]', 1024, 646),
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 3).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? '[Card caption]',
  captionDesc: s.captionDesc ?? '[Image description]',
  width: s.width,
  height: s.height,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/placeholder-16x9.webp';
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/placeholder-16x9-1920.webp';