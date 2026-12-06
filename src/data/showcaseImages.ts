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
    '/images/showcase/dining-hall-player-skeletons.webp',
    'Rainbow Six Siege cheat interface showing red player skeleton boxes on 1F Dining Hall',
    '1F Dining Hall',
    'Red skeleton boxes on operators',
    1024,
    576,
  ),
  shot(
    '/images/showcase/aiming-lane-player-skeletons.webp',
    'Rainbow Six Siege cheat interface showing green player skeleton boxes on the Aiming Lane',
    'Aiming Lane',
    'Green skeleton boxes on two operators',
    1024,
    576,
  ),
  shot(
    '/images/showcase/gallery-corridor-player-skeletons.webp',
    'Rainbow Six Siege cheat interface showing green player skeletons in a gallery corridor',
    'Gallery corridor',
    'Green skeletons, names, and distances',
    1024,
    576,
  ),
  shot(
    '/images/showcase/player-esp-menu.webp',
    'Rainbow Six Siege cheat interface showing Player ESP, box, skeleton, gadget, and radar controls',
    'Visuals menu',
    'Player ESP and gadget toggles',
    1024,
    646,
  ),
  shot(
    '/images/showcase/scope-side-entrance-box.webp',
    'R6 ESP screenshot showing a purple box and red skeleton on an operator seen through a scope',
    'Side entrance',
    'Purple box and red skeleton through a scope',
    1024,
    576,
  ),
  shot(
    '/images/showcase/front-yard-player-boxes.webp',
    'R6 ESP screenshot showing several red skeleton boxes on operators beyond a dark wall',
    'Front yard',
    'Red skeleton boxes beyond a wall',
    1024,
    576,
  ),
  shot(
    '/images/showcase/operator-lineup-skeletons.webp',
    'R6 ESP screenshot showing green skeletons and head circles on five operators in a lineup',
    'Operator lineup',
    'Green skeletons on Fuze, Thermite, Ash, Solid Snake, and Finka',
    1024,
    576,
  ),
  shot(
    '/images/showcase/aimbot-settings-menu.webp',
    'Rainbow Six Siege aimbot settings showing Enable Aimbot, smoothness 54, FOV 8 degrees, and Head selected',
    'Aimbot menu',
    'FOV, smoothness, and Head hitbox',
    1024,
    646,
  ),
  shot(
    '/images/showcase/media-center-player-skeletons.webp',
    'R6 ESP screenshot showing green skeleton boxes and distance labels in a media-center round',
    'Media center',
    'Green skeleton boxes and distances',
    811,
    565,
  ),
  shot(PLACEHOLDER_SRC, 'Gray frame', 'Gray frame', 'Gray frame', 1920, 1080),
  shot(
    '/images/showcase/cloud-dma-status-panel.webp',
    'Cloud DMA status panel showing Cloud DMA and AWS marked connected beside misc key and toggle rows',
    'Cloud status',
    'Cloud DMA and AWS marked connected',
    1024,
    646,
  ),
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 3).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Image',
  captionDesc: s.captionDesc ?? s.alt,
  width: s.width,
  height: s.height,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/placeholder-16x9.webp';
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/placeholder-16x9-1920.webp';
