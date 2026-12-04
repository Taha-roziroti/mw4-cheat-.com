import type { ProductSlide } from './products';
import { checkoutPath } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import { PLACEHOLDER_COPY } from './placeholders';
import { HERO_SHOWCASE_SLIDES } from './showcaseImages';

export interface LandingCatalogProduct {
  slug: string;
  label: string;
  title: string;
  href: string;
  buyUrl: string;
  features: string[];
  more: number;
  icon: IconName;
  badge?: string;
  variant?: 'essential' | 'popular' | 'limited';
}

export const heroSlides: ProductSlide[] = HERO_SHOWCASE_SLIDES;

export const landingProducts: LandingCatalogProduct[] = [
  {
    slug: 'main-product',
    label: 'Cheat licence',
    title: PLACEHOLDER_COPY.productName,
    href: '/',
    buyUrl: checkoutPath('mainProduct'),
    variant: 'popular',
    icon: 'coreProduct',
    badge: 'Licence',
    features: ['ESP', 'Aimbot', 'Weapon options', 'Windows PC'],
    more: 0,
  },
  {
    slug: 'cloud-dma',
    label: 'Separate setup',
    title: 'Cloud DMA',
    href: '/cloud-dma-for-rust/',
    buyUrl: checkoutPath('cloudDma'),
    variant: 'essential',
    icon: 'dmaHardware',
    badge: 'Separate',
    features: ['One PC', 'Hyper-V', 'HVCI', 'TPM'],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'Player and world ESP',
    desc: 'Player, loot, resource, and threat ESP from the listing.',
    href: '/rust-esp-cheats/',
    readLabel: 'Open the Rust ESP notes',
  },
  {
    title: 'Aimbot feature',
    desc: 'FOV, smoothing, aim bone, and key options.',
    href: '/rust-aimbot/',
    readLabel: 'Open the aimbot notes',
  },
  {
    title: 'No recoil options',
    desc: 'Yaw, pitch, sway, spread, and fire helpers.',
    href: '/rust-no-recoil/',
    readLabel: 'Open the weapon control notes',
  },
  {
    title: 'Monthly and lifetime',
    desc: 'Licence lengths, with extra costs kept separate.',
    href: '/rust-cheat-price/',
    readLabel: 'Open the pricing notes',
  },
  {
    title: 'One-PC Hyper-V',
    desc: 'Windows requirements and the separate activation products.',
    href: '/cloud-dma-for-rust/',
    readLabel: 'Open the Cloud DMA notes',
  },
  {
    title: 'Independent review',
    desc: 'Features, costs, and limits without a star rating.',
    href: '/rust-cheats-review/',
    readLabel: 'Open the review',
  },
] as const;
