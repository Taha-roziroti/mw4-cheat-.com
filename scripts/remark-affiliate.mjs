import { visit } from 'unist-util-visit';
import { CHECKOUT_URLS } from '../src/config/checkout-redirects.mjs';

function affiliateHrefForContentSlug(slug) {
  const normalized = slug.endsWith('/') ? slug : `${slug}/`;
  if (normalized.includes('cloud-dma')) return CHECKOUT_URLS.cloudDma;
  if (normalized.includes('hwid-spoofer')) return CHECKOUT_URLS.hwidSpoofer;
  return '/go/';
}

const FILE_SLUG = [
  ['index.md', '/'],
  ['aim.md', '/aim/'],
  ['features.md', '/features/'],
  ['pricing.md', '/pricing/'],
  ['cloud-dma.md', '/cloud-dma/'],
  ['system-requirements.md', '/system-requirements/'],
  ['cloud-dma-setup.md', '/guides/cloud-dma-setup/'],
];

function slugFromFile(file) {
  const path = file.path ?? file.history?.[0] ?? '';
  const base = path.split(/[/\\]/).pop() ?? '';
  for (const [name, slug] of FILE_SLUG) {
    if (base === name || path.includes(name)) return slug;
  }
  return '/';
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