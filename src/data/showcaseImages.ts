/** Product stills for the hero carousel, feature cards, and page previews. Uses /images/gameplay/ captures. */

import { GAMEPLAY_IMAGES } from './gameplayImages';

export const SHOWCASE_ASSET_ROOT = '/images/gameplay/';

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  captionDesc?: string;
}

const GAMEPLAY_SRC = GAMEPLAY_IMAGES.espXylo;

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
    GAMEPLAY_SRC,
    'MW4 gameplay and MW4 cheat provider showcase',
    'MW4 provider overview',
    'Gameplay screenshot with ESP and radar overlays',
    1920,
    1080,
  ),
  shot(
    GAMEPLAY_IMAGES.zadeyoVisuals,
    'MW4 cheats gameplay screenshot showing product overview',
    'MW4 cheats',
    'Visuals menu with player ESP and loot settings',
    1920,
    1080,
  ),
  shot(
    GAMEPLAY_IMAGES.zadeyoAimbot,
    'Modern Warfare 4 PC gameplay guide thumbnail',
    'MW4 guides',
    'Aimbot configuration panel screenshot',
    1920,
    1080,
  ),
];

const HERO_BRAND_MARK = GAMEPLAY_IMAGES.siteMark;
const HERO_WIDE_ART = GAMEPLAY_IMAGES.espXylo;

export const HERO_SHOWCASE_SLIDES = [
  {
    src: GAMEPLAY_IMAGES.espXylo,
    alt: 'Modern Warfare 4 gameplay with ESP overlays for MW4 cheat software',
    caption: 'MW4 gameplay',
    captionDesc: 'In-match ESP and targeting example',
    width: 1920,
    height: 1080,
  },
  {
    src: GAMEPLAY_IMAGES.xylo2,
    alt: 'MW4 match screenshot showing player ESP and match feed',
    caption: 'ESP in match',
    captionDesc: 'Live player boxes during a multiplayer round',
    width: 1920,
    height: 1080,
  },
  {
    src: GAMEPLAY_IMAGES.zadeyoVisuals,
    alt: 'MW4 cheat visuals menu showing player ESP and loot toggles',
    caption: 'Visuals menu',
    captionDesc: 'Player ESP, loot, and radar settings',
    width: 1920,
    height: 1080,
  },
  {
    src: GAMEPLAY_IMAGES.zadeyoAimbot,
    alt: 'MW4 aimbot settings menu with smoothing and FOV controls',
    caption: 'Aimbot menu',
    captionDesc: 'Aim keys, bones, and FOV configuration',
    width: 1920,
    height: 1080,
  },
  {
    src: GAMEPLAY_IMAGES.zadeyoMisc,
    alt: 'MW4 software misc settings for radar and utilities',
    caption: 'Misc utilities',
    captionDesc: 'Radar scale, colors, and helper toggles',
    width: 1920,
    height: 1080,
  },
  {
    src: GAMEPLAY_IMAGES.trueFox,
    alt: 'MW4 gameplay capture with external client overlay',
    caption: 'Cloud-style session',
    captionDesc: 'Full-match view with overlay active',
    width: 1920,
    height: 1080,
  },
  {
    src: GAMEPLAY_IMAGES.anyway,
    alt: 'MW4 Ground War screenshot illustrating ready-to-play accounts',
    caption: 'Large-map play',
    captionDesc: 'Ground War perspective with HUD visible',
    width: 1920,
    height: 1080,
  },
] as const;

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = HERO_BRAND_MARK;
export const HERO_SECTION_LCP_PRELOAD = HERO_WIDE_ART;