/** Partner checkout URLs (used directly on product pages and after product selection). */
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

export const CHECKOUT_URLS = {
  mainProduct: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fmw4&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fcloud-dma',
  hwidSpoofer: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fhwid-spoofer',
  skinChanger: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  ugc: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fugc&sf=zadeyo',
};

/** Slugs served by `src/pages/go/[slug].astro` (instant client redirect). */
export const CHECKOUT_BRIDGE_SLUGS = [
  'main-product',
  'cloud-dma',
  'hwid-spoofer',
  'skin-changer',
  'ugc',
];

const bridgePathSet = new Set(CHECKOUT_BRIDGE_SLUGS.map((s) => `/go/${s}/`));

const SLUG_TO_PRODUCT = {
  'main-product': 'mainProduct',
  'cloud-dma': 'cloudDma',
  'hwid-spoofer': 'hwidSpoofer',
  'skin-changer': 'skinChanger',
  ugc: 'ugc',
};

/** Edge / serve redirects for legacy `/go/*` paths (none use external URLs here). */
export const CHECKOUT_PATH_REDIRECTS = new Map();

export function checkoutDestinationForSlug(slug) {
  const product = SLUG_TO_PRODUCT[slug];
  if (!product) return null;
  return CHECKOUT_URLS[product] ?? null;
}

function mergeSearchParams(destination, search) {
  if (!search || search === '?') return destination;
  if (!destination.startsWith('http://') && !destination.startsWith('https://')) return destination;
  const raw = search.startsWith('?') ? search.slice(1) : search;
  if (!raw) return destination;
  const dest = new URL(destination);
  const extra = new URLSearchParams(raw);
  for (const [key, value] of extra) {
    dest.searchParams.set(key, value);
  }
  return dest.toString();
}

export function isCheckoutBridgePath(pathname) {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return bridgePathSet.has(normalized);
}

export function resolveCheckoutPathRedirect(pathname, search = '') {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const withoutTrailing = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const fromMap =
    CHECKOUT_PATH_REDIRECTS.get(pathname) ??
    CHECKOUT_PATH_REDIRECTS.get(normalized) ??
    CHECKOUT_PATH_REDIRECTS.get(withoutTrailing);
  if (fromMap) return mergeSearchParams(fromMap, search);
  return null;
}

/** Relative lines only. Cloudflare static `_redirects` rejects absolute URLs. */
export function checkoutRedirectLines() {
  const lines = [];
  for (const [from, to] of CHECKOUT_PATH_REDIRECTS) {
    if (to.startsWith('http://') || to.startsWith('https://')) continue;
    lines.push(`${from} ${to} 302`);
  }
  return lines;
}