/** Static path redirects (301). Keys are pathname without query/hash. */
export const PATH_REDIRECTS = new Map([
  ['/about', '/about/'],
  ['/affiliate-disclosure', '/about/'],
  ['/affiliate-disclosure/', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/cheats', '/'],
  ['/cheats/', '/'],
  ['/cheats/lite', '/'],
  ['/cheats/lite/', '/'],
  ['/cheats/pro', '/'],
  ['/cheats/pro/', '/'],
  ['/cheats/elite', '/'],
  ['/cheats/elite/', '/'],
  ['/cheats/compare', '/'],
  ['/cheats/compare/', '/'],
  ['/guides/system-requirements', '/cloud-dma-for-rust/'],
  ['/guides/system-requirements/', '/cloud-dma-for-rust/'],
  ['/system-requirements', '/cloud-dma-for-rust/'],
  ['/system-requirements/', '/cloud-dma-for-rust/'],
  ['/enshrouded-esp', '/rust-esp-cheats/'],
  ['/enshrouded-esp/', '/rust-esp-cheats/'],
  ['/enshrouded-aimbot', '/rust-aimbot/'],
  ['/enshrouded-aimbot/', '/rust-aimbot/'],
  ['/features', '/rust-esp-cheats/'],
  ['/features/', '/rust-esp-cheats/'],
  ['/aim', '/rust-aimbot/'],
  ['/aim/', '/rust-aimbot/'],
  ['/pricing', '/rust-cheat-price/'],
  ['/pricing/', '/rust-cheat-price/'],
  ['/review', '/rust-cheats-review/'],
  ['/review/', '/rust-cheats-review/'],
  ['/hwid-spoofer', '/rust-hwid-spoofer/'],
  ['/hwid-spoofer/', '/rust-hwid-spoofer/'],
  ['/blog', '/'],
  ['/blog/', '/'],
  ['/cloud-dma', '/cloud-dma-for-rust/'],
  ['/cloud-dma/', '/cloud-dma-for-rust/'],
  ['/cloud-dma-setup', '/cloud-dma-for-rust/'],
  ['/cloud-dma-setup/', '/cloud-dma-for-rust/'],
  ['/guides/cloud-dma-setup', '/cloud-dma-for-rust/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma-for-rust/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}
