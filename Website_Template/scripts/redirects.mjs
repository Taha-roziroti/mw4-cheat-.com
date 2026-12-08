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
  ['/guides/system-requirements', '/requirements/'],
  ['/guides/system-requirements/', '/requirements/'],
  ['/system-requirements', '/requirements/'],
  ['/system-requirements/', '/requirements/'],
  ['/features', '/feature-a/'],
  ['/features/', '/feature-a/'],
  ['/aim', '/feature-b/'],
  ['/aim/', '/feature-b/'],
  ['/esp', '/feature-a/'],
  ['/esp/', '/feature-a/'],
  ['/aimbot', '/feature-b/'],
  ['/aimbot/', '/feature-b/'],
  ['/weapon-control', '/feature-b/'],
  ['/weapon-control/', '/feature-b/'],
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
  ['/r6-esp', '/feature-a/'],
  ['/r6-esp/', '/feature-a/'],
  ['/r6-aimbot', '/feature-b/'],
  ['/r6-aimbot/', '/feature-b/'],
  ['/r6-cheat-pricing', '/pricing/'],
  ['/r6-cheat-pricing/', '/pricing/'],
  ['/r6-cheat-requirements', '/requirements/'],
  ['/r6-cheat-requirements/', '/requirements/'],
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