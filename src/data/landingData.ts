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
    label: 'Siege access',
    title: 'Rainbow Six Siege cheat',
    href: '/',
    buyUrl: checkoutPath('mainProduct'),
    variant: 'popular',
    icon: 'coreProduct',
    badge: 'Licence',
    features: ['Player ESP', 'Gadget markers', 'Aimbot controls', '31 days or lifetime'],
    more: 0,
  },
  {
    slug: 'cloud-dma',
    label: 'Separate layer',
    title: 'Cloud DMA software',
    href: '/cloud-dma/',
    buyUrl: checkoutPath('cloudDma'),
    variant: 'essential',
    icon: 'dmaHardware',
    badge: 'Separate',
    features: ['One PC', 'Hyper-V layer', 'Lifetime $50', 'Named add-ons extra'],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'Player and gadget markers',
    desc: 'Boxes, skeletons, snaplines, and the attacker and defender gadget list from the Siege listing.',
    href: '/r6-esp/',
    readLabel: '',
  },
  {
    title: 'FOV and hitbox rows',
    desc: 'The listed field of view, smoothness, and head, chest, stomach, or pelvis hitbox choices.',
    href: '/r6-aimbot/',
    readLabel: '',
  },
  {
    title: 'Windows and Hyper-V checks',
    desc: 'The published Windows, security, and virtualization lines, including the separate Cloud DMA purchase.',
    href: '/r6-cheat-requirements/',
    readLabel: 'Open the requirements guide',
  },
] as const;
