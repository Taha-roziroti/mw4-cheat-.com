import type { SitemapItem } from '@astrojs/sitemap';
import { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';
import { blogPosts } from '../data/blog';
import { parseBlogDate } from '../utils/schema';
import sitemapLastmod from '../data/sitemap-lastmod.json';

const buildDate = new Date().toISOString();

const routeLastmod = sitemapLastmod as Record<string, string>;

function lastmodForPath(path: string): string {
  const date = routeLastmod[path];
  if (!date) return buildDate;
  if (date.includes('T')) return date.endsWith('Z') ? date : `${date}Z`;
  return `${date}T12:00:00.000Z`;
}

const blogLastmod = new Map(
  blogPosts.map((post) => [`/blog/${post.slug}/`, parseBlogDate(post.date)] as const),
);

function pathnameFromUrl(url: string): string {
  const path = new URL(url).pathname;
  return path.endsWith('/') ? path : `${path}/`;
}

export function sitemapSerialize(item: SitemapItem): SitemapItem | undefined {
  const path = pathnameFromUrl(item.url);

  const indexable = new Set(INDEXABLE_MONEY_ROUTES);
  if (!indexable.has(path)) return undefined;

  if (path.includes('/404') || path.startsWith('/go/') || path.includes('/rss.xml')) {
    return undefined;
  }

  if (path.startsWith('/cheats/')) {
    return undefined;
  }

  if (path.startsWith('/blog/') && path !== '/blog/') {
    return undefined;
  }

  if (path.startsWith('/forum/') && path !== '/forum/') {
    return undefined;
  }

  if (path.startsWith('/products/')) {
    return undefined;
  }

  item.lastmod = lastmodForPath(path);

  if (path === '/') {
    item.priority = 1;
    item.changefreq = 'weekly';
    return item;
  }

  if (path === '/pricing/' || path === '/features/' || path === '/aim/' || path === '/system-requirements/') {
    item.priority = 0.9;
    item.changefreq = 'weekly';
    return item;
  }

  if (path === '/cloud-dma/' || path === '/review/' || path === '/trainer-alternatives/') {
    item.priority = 0.8;
    item.changefreq = 'monthly';
    return item;
  }

  if (path === '/faq/') {
    item.priority = 0.7;
    item.changefreq = 'monthly';
    return item;
  }

  if (path === '/blog/') {
    item.priority = 0.9;
    item.changefreq = 'weekly';
    return item;
  }

  if (path === '/forum/') {
    item.priority = 0.8;
    item.changefreq = 'daily';
    return item;
  }

  if (path.startsWith('/forum/')) {
    item.priority = 0.6;
    item.changefreq = 'weekly';
    return item;
  }

  if (path.startsWith('/blog/')) {
    item.priority = 0.7;
    item.changefreq = 'monthly';
    item.lastmod = blogLastmod.get(path) ?? buildDate;
    return item;
  }

  if (path === '/pricing/' || path === '/cloud-dma/' || path === '/hwid-spoofer/') {
    item.priority = 0.9;
    item.changefreq = 'weekly';
    return item;
  }

  if (path.startsWith('/guides/')) {
    item.priority = 0.75;
    item.changefreq = 'monthly';
    return item;
  }

  if (path.startsWith('/products/')) {
    item.priority = 0.8;
    item.changefreq = 'weekly';
    return item;
  }

  if (
    path === '/about/' ||
    path === '/support/' ||
    path === '/privacy/' ||
    path === '/terms/' ||
    path === '/faq/'
  ) {
    item.priority = 0.5;
    item.changefreq = 'yearly';
    return item;
  }

  item.priority = 0.6;
  item.changefreq = 'monthly';
  return item;
}
