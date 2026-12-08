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
    label: '[Product label]',
    title: PLACEHOLDER_COPY.productName,
    href: '/',
    buyUrl: checkoutPath('mainProduct'),
    variant: 'popular',
    icon: 'coreProduct',
    badge: '[Badge]',
    features: ['[Feature one]', '[Feature two]', '[Feature three]', '[Feature four]'],
    more: 0,
  },
  {
    slug: 'cloud-dma',
    label: '[Add-on label]',
    title: '[Add-on product name]',
    href: '/addon/',
    buyUrl: checkoutPath('cloudDma'),
    variant: 'essential',
    icon: 'dmaHardware',
    badge: '[Badge two]',
    features: ['[Feature one]', '[Feature two]', '[Feature three]', '[Feature four]'],
    more: 0,
  },
];

export const guideCards = [
  {
    title: '[Card title]',
    desc: '[Card paragraph]',
    href: '/feature-a/',
    readLabel: '[Button label]',
  },
  {
    title: '[Card title two]',
    desc: '[Card paragraph two]',
    href: '/feature-b/',
    readLabel: '[Button label two]',
  },
  {
    title: '[Card title three]',
    desc: '[Card paragraph three]',
    href: '/requirements/',
    readLabel: '[Button label three]',
  },
] as const;