/**
 * Writes audit/anchor-inventory.json from built HTML (cursor-seo-audit-prompt §3).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INDEXABLE_MONEY_ROUTES } from '../config/site.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(root, '..');
const dist = path.join(projectRoot, 'dist');
const outDir = path.join(projectRoot, 'audit');
const outFile = path.join(outDir, 'anchor-inventory.json');

const ROUTES = new Set([
  ...INDEXABLE_MONEY_ROUTES,
  '/guides/system-requirements/',
  '/guides/cloud-dma-setup/',
  '/about/',
  '/support/',
  '/privacy/',
  '/terms/',
  '/faq/',
  '/contact/',
]);

function routeFromFile(file) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  const m = rel.match(/^(.+)\/index\.html$/);
  return m ? `/${m[1]}/` : null;
}

function walkHtml(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, files);
    else if (ent.name.endsWith('.html')) files.push(p);
  }
  return files;
}

function normalizeText(text) {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function anchorText(inner) {
  const visible = inner.replace(/<[^>]*class="[^"]*\bsr-only\b[^"]*"[^>]*>[\s\S]*?<\/[a-z0-9]+>/gi, ' ');
  const imgAlt = visible.match(/<img[^>]*alt\s*=\s*["']([^"']*)["']/i)?.[1];
  const stripped = visible.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!stripped && imgAlt) return imgAlt.trim();
  return stripped;
}

function stillOpen(html, index, tag) {
  const before = html.slice(0, index);
  const open = before.lastIndexOf(`<${tag}`);
  if (open < 0) return false;
  const close = before.lastIndexOf(`</${tag}`);
  return open > close;
}

function regionForMatch(html, index) {
  if (stillOpen(html, index, 'header')) return 'header';
  if (stillOpen(html, index, 'footer')) return 'footer';
  const before = html.slice(0, index);
  const navOpen = before.lastIndexOf('<nav');
  const navClose = before.lastIndexOf('</nav');
  if (navOpen > navClose) {
    const navTag = html.slice(navOpen, html.indexOf('>', navOpen) + 1);
    if (/breadcrumb/i.test(navTag)) return 'breadcrumb';
    if (/\btoc\b|table of contents/i.test(navTag)) return 'toc';
  }
  return 'body';
}

function tagEnd(html, start) {
  let quote = '';
  for (let i = start; i < html.length; i += 1) {
    const char = html[i];
    if (quote) {
      if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === '>') return i;
  }
  return -1;
}

function collect(html, route) {
  const items = [];
  let cursor = 0;
  while (cursor < html.length) {
    const start = html.toLowerCase().indexOf('<a', cursor);
    if (start < 0) break;
    const next = html[start + 2] ?? '';
    if (!/[\s>/]/.test(next)) {
      cursor = start + 2;
      continue;
    }
    const openEnd = tagEnd(html, start);
    if (openEnd < 0) break;
    const close = html.toLowerCase().indexOf('</a>', openEnd);
    if (close < 0) break;
    const open = html.slice(start, openEnd + 1);
    const inner = html.slice(openEnd + 1, close);
    const href = open.match(/href\s*=\s*["']([^"']+)["']/i)?.[1] ?? '';
    cursor = close + 4;
    if (!href || href === '#' || href.startsWith('javascript:')) continue;
    const text = anchorText(inner);
    if (!text) continue;
    const rel = open.match(/rel\s*=\s*["']([^"']+)["']/i)?.[1] ?? '';
    items.push({
      page: route,
      region: regionForMatch(html, start),
      text,
      normalized: normalizeText(text),
      href,
      rel,
    });
  }
  return items;
}

if (!fs.existsSync(dist)) {
  console.error('build-anchor-inventory: dist/ missing — run build first');
  process.exit(1);
}

const inventory = [];
for (const file of walkHtml(dist)) {
  const route = routeFromFile(file);
  if (!route || !ROUTES.has(route)) continue;
  inventory.push(...collect(fs.readFileSync(file, 'utf8'), route));
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify({ generatedAt: new Date().toISOString(), count: inventory.length, anchors: inventory }, null, 2)}\n`);
console.log(`build-anchor-inventory: ${inventory.length} anchors → ${path.relative(projectRoot, outFile)}`);