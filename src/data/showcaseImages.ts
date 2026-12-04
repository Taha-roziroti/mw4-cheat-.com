/** Product stills for the hero carousel, feature cards, and money-page previews. */

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  caption?: string;
  captionDesc?: string;
}

function shot(file: string, alt: string, caption: string): ShowcaseShot {
  return {
    src: `/images/showcase/${file}`,
    alt,
    caption,
    captionDesc: alt,
  };
}

/**
 * Placement follows the Step 1 inventory (each still used for its role):
 * hero overview → ESP/aimbot/Cloud DMA; money pages get the matching UI/gameplay still.
 */
export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  // 0–2: homepage hero carousel
  shot(
    'esp-fov-stone-base.webp',
    'Rust ESP over a stone base with blue player boxes, white skeletons, and a circular FOV indicator.',
    'Player ESP',
  ),
  shot(
    'aimbot-menu-sunset.webp',
    'Rust aimbot settings menu at sunset showing FOV, smoothing, aim bone, and key options.',
    'Aimbot',
  ),
  shot(
    'cloud-dma-dashboard.webp',
    'Cloud DMA for Rust dashboard with ESP, Aimbot, and Misc feature cards over a forest base.',
    'Cloud DMA',
  ),
  // 3: homepage feature / aim overlay
  shot(
    'watery-aim-overlay.webp',
    'First-person Rust view through water with distance and target overlay markers.',
    'Aim overlay',
  ),
  // 4–6: ESP page stills
  shot(
    'esp-courtyard.webp',
    'Rust player ESP in a courtyard with red silhouettes and distance labels on nearby players.',
    'Player ESP',
  ),
  shot(
    'esp-loot-bushland.webp',
    'Rust loot and world ESP labels on wood, rock, and spear through bushland under a purple sky.',
    'World ESP',
  ),
  shot(
    'esp-pier-skeletons.webp',
    'Rust player ESP on a pier with blue boxes and skeleton overlays, including a labeled player.',
    'Player ESP',
  ),
  // 7: aimbot FOV / sight
  shot(
    'aim-sight-circle.webp',
    'Rust view through a holographic sight with a green skeleton ESP and red aim circle.',
    'Aimbot FOV',
  ),
  // 8: weapon / no-recoil page (closest weapon UI provided)
  shot(
    'skin-changer-weapons.webp',
    'Rust Skin Changer weapons tab showing AK skin options and a weapon preview panel.',
    'Weapons',
  ),
  // 9: HWID
  shot(
    'hwid-spoofer-overlay.webp',
    'Rust HWID Spoofer window overlaid on sunset gameplay with hardware spoof controls visible.',
    'HWID Spoofer',
  ),
  // 10: review
  shot(
    'esp-night-labels.webp',
    'Nighttime Rust ESP with a yellow skeleton box and item labels over a dark compound.',
    'ESP review',
  ),
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 3).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Product',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/rust-campfire-night.webp';
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/rust-campfire-night-1920.webp';
