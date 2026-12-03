import { checkoutPath, PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { CLOUD_DMA_CHECKOUT, MAIN_PRODUCT_CHECKOUT } from '../data/productCatalog';
import { PRODUCT_ID, SITE_URL } from '../data/site';
import {
  breadcrumbSchema,
  guideArticleSchema,
  productSchema,
  webPageSchema,
  type BreadcrumbItem,
} from './schema';

export function breadcrumbsForRoute(route: string): BreadcrumbItem[] {
  if (route === '/') return [{ name: 'Home', path: '/' }];
  if (route === '/pricing/') {
    return [
      { name: 'Home', path: '/' },
      { name: '[Nav pricing]', path: '/pricing/' },
    ];
  }
  if (route === '/cloud-dma/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Cloud DMA', path: '/cloud-dma/' },
    ];
  }
  if (route === '/hwid-spoofer/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'HWID Spoofer', path: '/hwid-spoofer/' },
    ];
  }
  if (route === '/guides/cloud-dma-setup/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Setup guide', path: '/guides/cloud-dma-setup/' },
    ];
  }
  if (route === '/guides/system-requirements/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Plans', path: '/#products' },
      { name: 'System requirements', path: '/guides/system-requirements/' },
    ];
  }
  if (route === '/features/') {
    return [
      { name: 'Home', path: '/' },
      { name: '[Nav features]', path: '/features/' },
    ];
  }
  if (route === '/aim/') {
    return [
      { name: 'Home', path: '/' },
      { name: '[Nav aim]', path: '/aim/' },
    ];
  }
  return [{ name: 'Home', path: '/' }];
}

export function jsonLdForContentPage(input: {
  route: string;
  seoTitle: string;
  metaDescription: string;
  schemaTypes: string[];
  articlePublished?: string;
}): Record<string, unknown>[] {
  const breadcrumbs = breadcrumbsForRoute(input.route);
  const blocks: Record<string, unknown>[] = [];

  if (input.schemaTypes.includes('Product')) {
    if (input.route === '/') {
      blocks.push(
        productSchema({
          name: 'Enshrouded cheats for PC',
          description: input.metaDescription,
          url: '/',
          offerUrl: MAIN_PRODUCT_CHECKOUT,
          sku: 'enshrouded-cheats',
          productId: PRODUCT_ID,
          omitOffers: true,
        }),
      );
    } else if (input.route === '/pricing/') {
      blocks.push(
        productSchema({
          name: 'Enshrouded cheats',
          description: input.metaDescription,
          url: '/pricing/',
          offerUrl: MAIN_PRODUCT_CHECKOUT,
          sku: 'enshrouded-cheats-license',
          productId: `${SITE_URL}/pricing/#product`,
          omitOffers: true,
        }),
      );
    } else if (input.route === '/cloud-dma/') {
      blocks.push(
        productSchema({
          name: 'Enshrouded Cloud DMA',
          description: input.metaDescription,
          url: '/cloud-dma/',
          offerUrl: CLOUD_DMA_CHECKOUT,
          sku: 'enshrouded-cloud-dma',
          productId: `${SITE_URL}/cloud-dma/#product`,
          omitOffers: true,
        }),
      );
    }
  }

  if (input.schemaTypes.includes('WebPage')) {
    blocks.push(
      webPageSchema({
        name: input.seoTitle,
        description: input.metaDescription,
        url: input.route,
      }),
    );
  }

  if (input.schemaTypes.includes('Article') && input.articlePublished) {
    blocks.push(
      guideArticleSchema({
        name: input.seoTitle,
        description: input.metaDescription,
        url: input.route,
        datePublished: input.articlePublished,
      }),
    );
  }

  if (input.schemaTypes.includes('BreadcrumbList')) {
    blocks.push(breadcrumbSchema(breadcrumbs));
  }

  return blocks;
}

export function defaultEndCtaHref(
  route: string,
  checkout?: 'main-product' | 'cloud-dma' | 'hwid-spoofer',
): string {
  if (checkout === 'cloud-dma') return checkoutPath('cloudDma');
  if (checkout === 'hwid-spoofer') return checkoutPath('hwidSpoofer');
  if (checkout === 'main-product') return checkoutPath('mainProduct');
  if (route === '/pricing/') return PRIMARY_CHECKOUT_PATH;
  if (route.includes('cloud-dma')) return checkoutPath('cloudDma');
  if (route.includes('hwid-spoofer')) return checkoutPath('hwidSpoofer');
  return PRIMARY_CHECKOUT_PATH;
}
