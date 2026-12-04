import { checkoutPath } from '../config/checkout';
import { MONTHLY_ACCESS_DAYS } from './productPricing';

export const PUBLISHER_DISCLAIMER =
  'Placeholder disclaimer — replace with publisher independence and risk language before taking traffic.';

export const FEATURE_TOOL_DISCLAIMER =
  'Placeholder disclaimer — confirm feature names and prices on the vendor listing before checkout.';

export const CLOUD_DMA_ADDITIONAL_SERVICES = [
  {
    name: 'GREENWARD',
    summary: 'Separately purchased component named in the Cloud DMA listing.',
  },
  {
    name: 'Static Server',
    summary: 'Separately purchased component. Not the same product as AWS.',
  },
  {
    name: 'AWS',
    summary: 'Separately purchased component. Not the same product as Static Server.',
  },
] as const;

export const MAIN_PRODUCT_CHECKOUT = checkoutPath('mainProduct');
export const CLOUD_DMA_CHECKOUT = checkoutPath('cloudDma');
export const HWID_SPOOFER_CHECKOUT = checkoutPath('hwidSpoofer');

export const mainProductOffers = [
  { name: '30 days', priceUsd: 35, url: MAIN_PRODUCT_CHECKOUT },
  { name: 'Lifetime', priceUsd: 150, url: MAIN_PRODUCT_CHECKOUT },
] as const;

export const mainProductOfferSet = mainProductOffers;

export const cloudDmaOffer = {
  name: 'Cloud DMA',
  priceUsd: 50,
  url: CLOUD_DMA_CHECKOUT,
} as const;

export const hwidSpooferOffer = {
  name: 'HWID Spoofer',
  priceUsd: 150,
  url: HWID_SPOOFER_CHECKOUT,
} as const;

export const mainProductFeatures = [
  'Placeholder feature bullet one',
  'Placeholder feature bullet two',
  'Placeholder feature bullet three',
  'Placeholder feature bullet four',
] as const;

export const PRODUCT_REQUIREMENTS = [
  'Windows 10 and Windows 11 64-bit (placeholder)',
] as const;

export const PRODUCT_REQUIREMENTS_NOTES = {
  client: 'Client: placeholder launcher notes',
  os: 'OS: Windows 10 or Windows 11 64-bit (placeholder)',
  hardware: 'Hardware: placeholder RAM and CPU notes',
  security: 'Security: placeholder virtualization notes',
  network: 'Network: stable internet for activation (placeholder)',
} as const;

export const CLOUD_DMA_REQUIREMENTS = [
  'Windows 10 or Windows 11 64-bit with Hyper-V capable edition (placeholder)',
  'CPU virtualization enabled (placeholder)',
  'Hyper-V and firmware checklist (placeholder)',
  'Minimum RAM placeholder',
] as const;

export { MONTHLY_ACCESS_DAYS };