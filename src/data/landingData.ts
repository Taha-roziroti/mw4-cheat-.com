import type { ProductSlide } from './products';
import { CHECKOUT_HUB_PATH } from '../config/checkout';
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
    buyUrl: CHECKOUT_HUB_PATH,
    variant: 'popular',
    icon: 'coreProduct',
    badge: 'Licence',
    features: ['ESP', 'Aimbot', 'Overlay', 'Windows PC'],
    more: 0,
  },
  {
    slug: 'cloud-dma',
    label: 'Separate setup',
    title: 'Cloud DMA',
    href: '/cloud-dma/',
    buyUrl: CHECKOUT_HUB_PATH,
    variant: 'essential',
    icon: 'dmaHardware',
    badge: 'Separate',
    features: ['One PC', 'Hyper-V', 'HVCI', 'TPM'],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'Shroud, chest, and base ESP',
    desc: 'The four ESP names on the listing.',
    href: '/features/',
    readLabel: 'Open the Shroud and chest notes',
  },
  {
    title: 'Aimbot feature',
    desc: 'What the listing confirms, and what it does not.',
    href: '/aim/',
    readLabel: 'Open the aimbot notes',
  },
  {
    title: 'Monthly and lifetime',
    desc: 'Licence lengths, with extra costs kept separate.',
    href: '/pricing/',
    readLabel: 'Open the monthly and lifetime notes',
  },
  {
    title: 'One-PC Hyper-V',
    desc: 'Windows requirements and the separate activation products.',
    href: '/cloud-dma/',
    readLabel: 'Open the Hyper-V setup notes',
  },
  {
    title: 'Independent review',
    desc: 'Features, costs, and limits without a star rating.',
    href: '/review/',
    readLabel: 'Open the independent write-up',
  },
] as const;
