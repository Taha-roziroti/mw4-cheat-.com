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
  ['/cheats/compare', '/best-mw4-cheats/'],
  ['/cheats/compare/', '/best-mw4-cheats/'],
  ['/guides/system-requirements', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/system-requirements/', '/blog/mw4-cheat-setup-guide/'],
  ['/system-requirements', '/blog/mw4-cheat-setup-guide/'],
  ['/system-requirements/', '/blog/mw4-cheat-setup-guide/'],
  ['/features', '/blog/mw4-cheat-features/'],
  ['/features/', '/blog/mw4-cheat-features/'],
  ['/aim', '/blog/mw4-cheat-features/'],
  ['/aim/', '/blog/mw4-cheat-features/'],
  ['/esp', '/blog/mw4-esp-explained/'],
  ['/esp/', '/blog/mw4-esp-explained/'],
  ['/aimbot', '/blog/mw4-cheat-features/'],
  ['/aimbot/', '/blog/mw4-cheat-features/'],
  ['/weapon-control', '/blog/mw4-cheat-features/'],
  ['/weapon-control/', '/blog/mw4-cheat-features/'],
  ['/pricing', '/mw4-cheats/'],
  ['/pricing/', '/mw4-cheats/'],
  ['/review', '/'],
  ['/review/', '/'],
  ['/blog', '/blog/'],
  ['/cloud-dma-setup', '/blog/mw4-cheat-setup-guide/'],
  ['/cloud-dma-setup/', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/cloud-dma-setup', '/blog/mw4-cheat-setup-guide/'],
  ['/guides/cloud-dma-setup/', '/blog/mw4-cheat-setup-guide/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
  ['/r6-esp', '/blog/mw4-esp-explained/'],
  ['/r6-esp/', '/blog/mw4-esp-explained/'],
  ['/r6-aimbot', '/blog/mw4-cheat-features/'],
  ['/r6-aimbot/', '/blog/mw4-cheat-features/'],
  ['/r6-cheat-pricing', '/mw4-cheats/'],
  ['/r6-cheat-pricing/', '/mw4-cheats/'],
  ['/r6-cheat-requirements', '/blog/mw4-cheat-setup-guide/'],
  ['/r6-cheat-requirements/', '/blog/mw4-cheat-setup-guide/'],
  ['/feature-a', '/blog/mw4-cheat-features/'],
  ['/feature-a/', '/blog/mw4-cheat-features/'],
  ['/feature-b', '/blog/mw4-cheat-features/'],
  ['/feature-b/', '/blog/mw4-cheat-features/'],
  ['/requirements', '/blog/mw4-cheat-setup-guide/'],
  ['/requirements/', '/blog/mw4-cheat-setup-guide/'],
  ['/trainer-alternatives', '/best-mw4-cheats/'],
  ['/trainer-alternatives/', '/best-mw4-cheats/'],
  ['/buy-mw4-cheats', '/mw4-cheats/'],
  ['/buy-mw4-cheats/', '/mw4-cheats/'],
  ['/buy-mw4-cheat', '/mw4-cheats/'],
  ['/buy-mw4-cheat/', '/mw4-cheats/'],
  ['/mw4-aimbot', '/blog/mw4-cheat-features/'],
  ['/mw4-aimbot/', '/blog/mw4-cheat-features/'],
  ['/mw4-esp', '/blog/mw4-esp-explained/'],
  ['/mw4-esp/', '/blog/mw4-esp-explained/'],
]);

export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}