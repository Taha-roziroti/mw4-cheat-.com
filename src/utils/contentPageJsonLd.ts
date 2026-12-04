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
  if (route === '/rust-cheat-price/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/rust-cheat-price/' },
    ];
  }
  if (route === '/cloud-dma-for-rust/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Cloud DMA', path: '/cloud-dma-for-rust/' },
    ];
  }
  if (route === '/rust-hwid-spoofer/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'HWID Spoofer', path: '/rust-hwid-spoofer/' },
    ];
  }
  if (route === '/rust-esp-cheats/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Rust ESP', path: '/rust-esp-cheats/' },
    ];
  }
  if (route === '/rust-aimbot/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Rust Aimbot', path: '/rust-aimbot/' },
    ];
  }
  if (route === '/rust-no-recoil/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'No Recoil', path: '/rust-no-recoil/' },
    ];
  }
  if (route === '/rust-cheats-review/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Review', path: '/rust-cheats-review/' },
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
          name: 'Rust cheats for PC',
          description: input.metaDescription,
          url: '/',
          offerUrl: MAIN_PRODUCT_CHECKOUT,
          sku: 'rust-cheats',
          productId: PRODUCT_ID,
          omitOffers: true,
        }),
      );
    } else if (input.route === '/rust-cheat-price/') {
      blocks.push(
        productSchema({
          name: 'Rust cheats',
          description: input.metaDescription,
          url: '/rust-cheat-price/',
          offerUrl: MAIN_PRODUCT_CHECKOUT,
          sku: 'rust-cheats-license',
          productId: `${SITE_URL}/rust-cheat-price/#product`,
          omitOffers: true,
        }),
      );
    } else if (input.route === '/cloud-dma-for-rust/') {
      blocks.push(
        productSchema({
          name: 'Cloud DMA',
          description: input.metaDescription,
          url: '/cloud-dma-for-rust/',
          offerUrl: CLOUD_DMA_CHECKOUT,
          sku: 'rust-cloud-dma',
          productId: `${SITE_URL}/cloud-dma-for-rust/#product`,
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
  if (route === '/rust-cheat-price/') return PRIMARY_CHECKOUT_PATH;
  if (route.includes('cloud-dma')) return checkoutPath('cloudDma');
  if (route.includes('hwid-spoofer')) return checkoutPath('hwidSpoofer');
  return PRIMARY_CHECKOUT_PATH;
}
