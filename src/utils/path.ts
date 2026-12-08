import { PRODUCT_BASE } from '../config/site';
import { MW4_ROUTES } from '../data/placeholders';

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

/** Former /cheats/* URLs → current routes (301 targets match astro.config + scripts/redirects.mjs). */
export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': MW4_ROUTES.home,
  '/cheats/': MW4_ROUTES.home,
  '/cheats/lite': MW4_ROUTES.home,
  '/cheats/lite/': MW4_ROUTES.home,
  '/cheats/pro': MW4_ROUTES.home,
  '/cheats/pro/': MW4_ROUTES.home,
  '/cheats/elite': MW4_ROUTES.home,
  '/cheats/elite/': MW4_ROUTES.home,
  '/cheats/compare': MW4_ROUTES.compare,
  '/cheats/compare/': MW4_ROUTES.compare,
  '/contact': '/support/',
  '/contact/': '/support/',
};

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/go/')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = LEGACY_PATH_MAP[pathname] ?? pathname;

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: MW4_ROUTES.home,
  blog: MW4_ROUTES.blog,
  forum: MW4_ROUTES.forum,
  cheats: MW4_ROUTES.cheats,
  compare: MW4_ROUTES.compare,
  products: MW4_ROUTES.cheats,
  productsElite: MW4_ROUTES.cheats,
  productsUtilities: MW4_ROUTES.faq,
  faq: MW4_ROUTES.faq,
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
} as const;

export function blogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

export function forumThreadPath(slug: string): string {
  return `/forum/${slug}/`;
}

export function cheatPath(slug: string): string {
  return productPath(slug);
}

export function productPath(slug: string): string {
  return `${PRODUCT_BASE}${slug}/`;
}