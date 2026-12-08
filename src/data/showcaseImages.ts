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
  shot(
    PLACEHOLDER_SRC,
    'MW4 gameplay and MW4 cheat provider showcase',
    'MW4 provider overview',
    'Placeholder hero still for Modern Warfare 4 PC research',
    1024,
    576,
  ),
  shot(
    PLACEHOLDER_SRC,
    'MW4 cheats gameplay screenshot showing product overview',
    'MW4 cheats',
    'Placeholder product still',
    1024,
    576,
  ),
  shot(
    PLACEHOLDER_SRC,
    'Modern Warfare 4 PC gameplay guide thumbnail',
    'MW4 guides',
    'Placeholder guide thumbnail',
    1024,
    646,
  ),
];

const HERO_BRAND_MARK = '/images/hero/mw4-cheat-provider-mark.png';

export const HERO_SHOWCASE_SLIDES = [
  {
    src: HERO_BRAND_MARK,
    alt: 'Golden brush-style character on a black square background',
    caption: 'MW4 Cheat Provider',
    captionDesc: 'Site mark used in the hero carousel',
    width: 225,
    height: 225,
  },
] as const;

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = HERO_BRAND_MARK;
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/mw4-cheat-provider-mark-1920.webp';