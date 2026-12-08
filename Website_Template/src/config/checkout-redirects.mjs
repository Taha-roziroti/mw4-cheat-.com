/** Visible buy links use these URLs directly so checkout does not pass through a bridge page. */
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

export const CHECKOUT_URLS = {
  mainProduct: AFFILIATE_LINK_PLACEHOLDER,
  cloudDma: AFFILIATE_LINK_PLACEHOLDER,
  hwidSpoofer: AFFILIATE_LINK_PLACEHOLDER,
  skinChanger: AFFILIATE_LINK_PLACEHOLDER,
  ugc: AFFILIATE_LINK_PLACEHOLDER,
};

/** Slugs served by `src/pages/go/[slug].astro` (instant client redirect — no edge 302). */
export const CHECKOUT_BRIDGE_SLUGS = ['main-product', 'cloud-dma', 'hwid-spoofer'];

const bridgePathSet = new Set(CHECKOUT_BRIDGE_SLUGS.map((s) => `/go/${s}/`));

/** Edge / serve redirects for legacy `/go/*` paths only (bridge slugs use static HTML). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/skin-changer', '/'],
  ['/go/skin-changer/', '/'],
  ['/go/ugc', '/'],
  ['/go/ugc/', '/'],
]);

export function checkoutDestinationForSlug(slug) {
  switch (slug) {
    case 'main-product':
    case 'cloud-dma':
    case 'hwid-spoofer':
    case 'skin-changer':
    case 'ugc':
      return AFFILIATE_LINK_PLACEHOLDER;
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