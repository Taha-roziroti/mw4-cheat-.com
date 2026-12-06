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
  ['/guides/system-requirements', '/r6-cheat-requirements/'],
  ['/guides/system-requirements/', '/r6-cheat-requirements/'],
  ['/system-requirements', '/r6-cheat-requirements/'],
  ['/system-requirements/', '/r6-cheat-requirements/'],
  ['/features', '/r6-esp/'],
  ['/features/', '/r6-esp/'],
  ['/aim', '/r6-aimbot/'],
  ['/aim/', '/r6-aimbot/'],
  ['/esp', '/r6-esp/'],
  ['/esp/', '/r6-esp/'],
  ['/aimbot', '/r6-aimbot/'],
  ['/aimbot/', '/r6-aimbot/'],
  ['/pricing', '/r6-cheat-pricing/'],
  ['/pricing/', '/r6-cheat-pricing/'],
  ['/weapon-control', '/r6-aimbot/'],
  ['/weapon-control/', '/r6-aimbot/'],
  ['/review', '/'],
  ['/review/', '/'],
  ['/blog', '/'],
  ['/blog/', '/'],
  ['/cloud-dma-setup', '/cloud-dma/'],
  ['/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/cloud-dma-setup', '/cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma/'],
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
