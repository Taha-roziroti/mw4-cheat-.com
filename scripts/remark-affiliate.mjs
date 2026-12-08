import { visit } from 'unist-util-visit';
import { CHECKOUT_URLS } from '../src/config/checkout-redirects.mjs';

function normalizeSlug(slug) {
  return slug.endsWith('/') ? slug : `${slug}/`;
}

function isDirectCheckoutSlug(slug) {
  const normalized = normalizeSlug(slug);
  return (
    normalized.includes('mw4-cheats') ||
    normalized.includes('cloud-dma') ||
    normalized.includes('hwid-spoofer') ||
    normalized.includes('skin-changer-cheats') ||
    normalized.includes('game-accounts')
  );
}

function checkoutProductForSlug(slug) {
  const normalized = normalizeSlug(slug);
  if (normalized.includes('cloud-dma')) return 'cloudDma';
  if (normalized.includes('hwid-spoofer')) return 'hwidSpoofer';
  if (normalized.includes('skin-changer')) return 'skinChanger';
  if (normalized.includes('game-accounts')) return 'ugc';
  return 'mainProduct';
}

function checkoutPath(product) {
  return CHECKOUT_URLS[product] ?? CHECKOUT_URLS.mainProduct;
}

function affiliateHrefForContentSlug(slug) {
  if (isDirectCheckoutSlug(slug)) {
    return checkoutPath(checkoutProductForSlug(slug));
  }
  return '/go/';
}

function slugFromFile(file) {
  const path = (file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
  const m = path.match(/content\/pages\/(.+)\.md$/);
  if (!m) return '/';
  const rel = m[1];
  if (rel === 'home') return '/';
  if (rel.startsWith('blog/')) return `/blog/${rel.slice(5)}/`;
  if (rel.startsWith('forum/')) return `/forum/${rel.slice(6)}/`;
  return `/${rel}/`;
}

export function remarkAffiliate() {
  return (tree, file) => {
    const href = affiliateHrefForContentSlug(slugFromFile(file));
    visit(tree, 'link', (node) => {
      if (node.url === 'AFFILIATE_LINK_PLACEHOLDER') {
        node.url = href;
      }
    });
  };
}