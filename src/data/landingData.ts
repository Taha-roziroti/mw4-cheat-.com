import type { ProductSlide } from './products';
import { checkoutPath } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import { PLACEHOLDER_COPY, MW4_ROUTES } from './placeholders';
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
    label: 'MW4 listing',
    title: PLACEHOLDER_COPY.productName,
    href: MW4_ROUTES.cheats,
    buyUrl: checkoutPath('mainProduct'),
    variant: 'popular',
    icon: 'coreProduct',
    badge: 'MW4',
    features: [
      'Read seller feature names',
      'Check setup requirements',
      'Review checkout terms',
      'Ask support before buying',
    ],
    more: 0,
  },
  {
    slug: 'guides',
    label: 'Guides',
    title: 'MW4 cheat guides',
    href: MW4_ROUTES.blog,
    buyUrl: MW4_ROUTES.blog,
    variant: 'essential',
    icon: 'dmaHardware',
    badge: 'Learn',
    features: [
      'Feature definitions',
      'ESP explainers',
      'RICOCHET background',
      'Setup requirement notes',
    ],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'MW4 cheat features explained',
    desc: 'Definitions for aimbot, triggerbot, ESP, and radar labels on listings.',
    href: MW4_ROUTES.blogFeatures,
    readLabel: 'Read the feature guide',
  },
  {
    title: 'MW4 ESP explained',
    desc: 'How player boxes, skeletons, and 2D radar overlays are described.',
    href: MW4_ROUTES.blogEsp,
    readLabel: 'Read the ESP guide',
  },
  {
    title: 'How to set up MW4 cheats on PC',
    desc: 'Windows and security topics sellers commonly list before install.',
    href: MW4_ROUTES.blogSetup,
    readLabel: 'Read the setup guide',
  },
] as const;