import { visit } from 'unist-util-visit';
import { CHECKOUT_URLS } from '../src/config/checkout-redirects.mjs';

function affiliateHrefForContentSlug(slug) {
  const normalized = slug.endsWith('/') ? slug : `${slug}/`;
  if (normalized.includes('addon')) return CHECKOUT_URLS.cloudDma;
  if (normalized.includes('utility')) return CHECKOUT_URLS.hwidSpoofer;
  return '/go/';
}

const FILE_SLUG = [
  ['index.md', '/'],
  ['feature-b.md', '/feature-b/'],
  ['feature-a.md', '/feature-a/'],
  ['pricing.md', '/pricing/'],
  ['requirements.md', '/requirements/'],
  ['addon.md', '/addon/'],
  ['utility.md', '/utility/'],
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