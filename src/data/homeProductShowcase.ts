/** Home page product rows: copy + 16×9 visual beside each offering. */

import { GAMEPLAY_IMAGES } from './gameplayImages';

export interface HomeProductShowcaseRow {
  id: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  /** Serve raster as-is (no width suffix srcset). */
  direct?: boolean;
}

export const HOME_PRODUCT_SHOWCASE: HomeProductShowcaseRow[] = [
  {
    id: 'mw4-cheats',
    title: 'MW4 cheat modules',
    description:
      'PC game software with aimbot, triggerbot, player ESP, 2D radar, loot information and additional in-game visual functions.',
    href: '/mw4-cheats/',
    linkLabel: 'Explore MW4 cheat modules',
    image: GAMEPLAY_IMAGES.espXylo,
    alt: 'MW4 gameplay screenshot showing ESP boxes and targeting overlays',
    width: 1920,
    height: 1080,
    direct: true,
  },
  {
    id: 'hwid-spoofer',
    title: 'HWID spoofer suite',
    description:
      'Hardware identifier tooling with spoofing for disk serials, MAC addresses, GPU IDs and an included cleaner.',
    href: '/hwid-spoofer/',
    linkLabel: 'View the hardware identifier tool',
    image: GAMEPLAY_IMAGES.zadeyoMisc,
    alt: 'MW4 software misc menu with system and utility-related toggles',
    width: 1920,
    height: 1080,
    direct: true,
  },
  {
    id: 'cloud-dma',
    title: 'Cloud DMA stack',
    description:
      'Infrastructure built around a Hyper-V virtual environment and an encrypted activation service for remote DMA workflows.',
    href: '/cloud-dma/',
    linkLabel: 'Explore the Cloud DMA layer',
    image: GAMEPLAY_IMAGES.trueFox,
    alt: 'External MW4 client gameplay screenshot used for Cloud DMA overview',
    width: 1920,
    height: 1080,
    direct: true,
  },
  {
    id: 'skin-changer',
    title: 'Skin changer catalog',
    description:
      'Cosmetic customization with premium weapon skins, character outfits and rare knife variants across supported titles.',
    href: '/skin-changer-cheats/',
    linkLabel: 'See cosmetic customization options',
    image: GAMEPLAY_IMAGES.xylo2,
    alt: 'MW4 gameplay screenshot highlighting in-match loadout and weapon visuals',
    width: 1920,
    height: 1080,
    direct: true,
  },
  {
    id: 'game-accounts',
    title: 'Ready-made accounts',
    description:
      'Ready-made gaming accounts in ranked, leveled and starter options. Inventory rotates as new stock becomes available.',
    href: '/game-accounts/',
    linkLabel: 'Browse ready-made game accounts',
    image: GAMEPLAY_IMAGES.anyway,
    alt: 'MW4 match gameplay screenshot illustrating ready-to-play account sessions',
    width: 1920,
    height: 1080,
    direct: true,
  },
];