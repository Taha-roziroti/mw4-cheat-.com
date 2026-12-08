/** Home page product rows: copy + 16×9 visual beside each offering. */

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
    title: 'MW4 Cheats',
    description:
      'PC game software with aimbot, triggerbot, player ESP, 2D radar, loot information and additional in-game visual functions.',
    href: '/mw4-cheats/',
    linkLabel: 'Explore MW4 cheat modules',
    image: '/images/hero/mw4-cheat-provider-mark-hero-1920.webp',
    alt: 'Modern Warfare 4 gameplay artwork illustrating MW4 cheat modules',
    width: 1920,
    height: 1080,
    direct: true,
  },
  {
    id: 'hwid-spoofer',
    title: 'HWID Spoofer',
    description:
      'Hardware identifier tooling with spoofing for disk serials, MAC addresses, GPU IDs and an included cleaner.',
    href: '/hwid-spoofer/',
    linkLabel: 'View the hardware identifier tool',
    image: '/images/showcase/placeholder-16x9.webp',
    alt: 'HWID Spoofer product artwork representing hardware identifiers',
    width: 1024,
    height: 576,
  },
  {
    id: 'cloud-dma',
    title: 'Cloud DMA',
    description:
      'Infrastructure built around a Hyper-V virtual environment and an encrypted activation service for remote DMA workflows.',
    href: '/cloud-dma/',
    linkLabel: 'Explore the Cloud DMA layer',
    image: '/images/showcase/placeholder-16x9.webp',
    alt: 'Cloud DMA virtualized software environment illustration',
    width: 1024,
    height: 576,
  },
  {
    id: 'skin-changer',
    title: 'Skin Changer',
    description:
      'Cosmetic customization with premium weapon skins, character outfits and rare knife variants across supported titles.',
    href: '/skin-changer-cheats/',
    linkLabel: 'See cosmetic customization options',
    image: '/images/showcase/placeholder-16x9.webp',
    alt: 'Gaming cosmetic customization product artwork',
    width: 1024,
    height: 576,
  },
  {
    id: 'game-accounts',
    title: 'Game Accounts',
    description:
      'Ready-made gaming accounts in ranked, leveled and starter options. Inventory rotates as new stock becomes available.',
    href: '/game-accounts/',
    linkLabel: 'Browse ready-made game accounts',
    image: '/images/showcase/placeholder-16x9.webp',
    alt: 'Ready-made gaming account product artwork',
    width: 1024,
    height: 576,
  },
];