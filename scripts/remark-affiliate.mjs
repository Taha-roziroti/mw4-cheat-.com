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
  ['r6-aimbot.md', '/r6-aimbot/'],
  ['r6-esp.md', '/r6-esp/'],
  ['r6-cheat-pricing.md', '/r6-cheat-pricing/'],
  ['r6-cheat-requirements.md', '/r6-cheat-requirements/'],
  ['cloud-dma.md', '/cloud-dma/'],
  ['hwid-spoofer.md', '/hwid-spoofer/'],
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
