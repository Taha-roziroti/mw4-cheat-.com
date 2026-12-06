/** Visible buy links use these URLs directly so checkout does not pass through a bridge page. */
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

export const CHECKOUT_URLS = {
  mainProduct: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Frainbow-six-siege&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fcloud-dma',
  hwidSpoofer: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fhwid-spoofer',
  skinChanger: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Frainbow-six-siege&sf=zadeyo',
  ugc: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Frainbow-six-siege&sf=zadeyo',
};

/** Slugs served by `src/pages/go/[slug].astro` (instant client redirect — no edge 302). */
export const CHECKOUT_BRIDGE_SLUGS = ['main-product', 'cloud-dma', 'hwid-spoofer'];

const bridgePathSet = new Set(CHECKOUT_BRIDGE_SLUGS.map((s) => `/go/${s}/`));

/** Edge / serve redirects for legacy `/go/*` paths only (bridge slugs use static HTML). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/main-product', CHECKOUT_URLS.mainProduct],
  ['/go/main-product/', CHECKOUT_URLS.mainProduct],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/skin-changer', '/'],
  ['/go/skin-changer/', '/'],
  ['/go/ugc', '/'],
  ['/go/ugc/', '/'],
]);

export function checkoutDestinationForSlug(slug) {
  switch (slug) {
    case 'main-product':
      return CHECKOUT_URLS.mainProduct;
    case 'cloud-dma':
      return CHECKOUT_URLS.cloudDma;
    case 'hwid-spoofer':
      return CHECKOUT_URLS.hwidSpoofer;
    case 'skin-changer':
      return CHECKOUT_URLS.skinChanger;
    case 'ugc':
      return CHECKOUT_URLS.ugc;
    default:
      return null;
  }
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
