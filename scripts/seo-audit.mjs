/**
 * Full SEO audit — builds (unless SKIP_BUILD=1), crawls dist/, runs project verifiers.
 */
import { execSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INDEXABLE_MONEY_ROUTES, SITE_URL, SITE_HOST } from '../config/site.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(root, '..');
const dist = path.join(projectRoot, 'dist');

const AUDIT_HTML_ROUTES = new Set([
  ...INDEXABLE_MONEY_ROUTES,
  '/about/',
  '/support/',
  '/privacy/',
  '/terms/',
  '/faq/',
  '/contact/',
]);

const BY_CATEGORY = {
  build: [],
  links: [],
  technical: [],
  hygiene: [],
  spells: [],
  redirects: [],
  keywords: [],
};

function fail(category, message) {
  BY_CATEGORY[category]?.push(message);
}

function walkHtmlFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtmlFiles(p, files);
    else if (ent.name.endsWith('.html')) files.push(p);
  }
  return files;
}

function routeFromFile(file) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404/';
  const m = rel.match(/^(.+)\/index\.html$/);
  return m ? `/${m[1]}/` : null;
}

function distFileForPath(p) {
  const rel = p.replace(/^\//, '');
  const asDir = path.join(dist, rel, 'index.html');
  if (fs.existsSync(asDir)) return asDir;
  const asFile = path.join(dist, rel);
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) return asFile;
  return null;
}

function resolveInternalHref(href) {
  let p = href;
  if (p.startsWith(SITE_URL)) p = p.slice(SITE_URL.length);
  if (!p.startsWith('/')) return null;
  const hash = p.indexOf('#');
  if (hash >= 0) p = p.slice(0, hash);
  if (!p) return null;
  if (p.startsWith('/go/')) return 'skip';
  if (/\.(xml|png|jpe?g|webp|svg|ico|webmanifest|css|js|mjs|woff2?|txt|xsl)$/i.test(p)) {
    return distFileForPath(p) ?? 'missing';
  }
  if (p === '/') return path.join(dist, 'index.html');
  if (!p.endsWith('/')) p = `${p}/`;
  return distFileForPath(p) ?? 'missing';
}

const REDIRECT_ONLY = new Set([
  '/cheats/',
  '/blog/',
  '/contact/',
]);

const TITLE_MIN = 35;
const TITLE_MAX = 72;
const DESC_MIN = 110;
const DESC_MAX = 165;

/** Copy that should not ship on a live page. */
const LEAK_PATTERNS = [
  /lorem ipsum/i,
  /Site template/i,
];

function auditPage(route, html, file) {
  if (!AUDIT_HTML_ROUTES.has(route)) {
    return;
  }

  const isHome = route === '/';
  const isMoney = INDEXABLE_MONEY_ROUTES.includes(route);

  if (!html.includes('rel="canonical"')) {
    fail('technical', `${route}: missing canonical (expected audited page)`);
    return;
  }

  if (html.includes('hreflang=')) {
    fail('technical', `${route}: hreflang alternate tags are not allowed`);
  }
  if (!html.includes('lang="en-US"') && !html.includes("lang='en-US'")) {
    if (!html.match(/<html[^>]*\slang=/i)) {
      fail('technical', `${route}: missing lang="en-US" on <html>`);
    } else {
      fail('technical', `${route}: <html> lang must be en-US`);
    }
  }

  const noindex = /noindex/i.test(html);
  const indexable =
    INDEXABLE_MONEY_ROUTES.includes(route) ||
    ['/about/', '/support/', '/privacy/', '/terms/'].includes(route);

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '';
  const desc = html.match(/name="description" content="([^"]*)"/i)?.[1] ?? '';
  if (!title) fail('technical', `${route}: missing <title>`);
  else if (indexable && !noindex && (title.length < TITLE_MIN || title.length > TITLE_MAX)) {
    fail('technical', `${route}: title length ${title.length} (target ${TITLE_MIN}–${TITLE_MAX}): ${title.slice(0, 50)}…`);
  }
  if (indexable && noindex) {
    fail('technical', `${route}: indexable route has noindex`);
  }
  const robotsMeta = html.match(/name="robots" content="([^"]*)"/i)?.[1] ?? '';
  if (indexable && /nofollow/i.test(robotsMeta)) {
    fail('technical', `${route}: indexable route has nofollow`);
  }
  if (!desc) fail('technical', `${route}: missing meta description`);
  else if (indexable && !noindex && (desc.length < DESC_MIN || desc.length > DESC_MAX)) {
    fail('technical', `${route}: meta description length ${desc.length} (target ${DESC_MIN}–${DESC_MAX})`);
  }

  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const h1Expected = 1;
  if (h1Count !== h1Expected) {
    fail('technical', `${route}: expected ${h1Expected} h1, found ${h1Count}`);
  }

  const canonical = `${SITE_URL}${isHome ? '/' : route}`;
  if (!html.includes(`<link rel="canonical" href="${canonical}"`)) {
    fail('technical', `${route}: canonical must be ${canonical}`);
  }

  if (isMoney || route === '/faq/') {
    for (const pat of LEAK_PATTERNS) {
      if (pat.test(html)) {
        fail('hygiene', `${route}: template leakage matched ${pat}`);
      }
    }
  }

  if (AUDIT_HTML_ROUTES.has(route)) {
    const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
    const visible = main.replace(/<[^>]+>/g, ' ');
    if (/\bplaceholder\b/i.test(visible)) {
      fail('hygiene', `${route}: visible "placeholder" in main content`);
    }
  }

  const hrefRe = /href\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    const href = m[1];
    if (href.startsWith('javascript:') || href === '#') {
      fail('links', `${route}: placeholder href ${href}`);
      continue;
    }
    if (/localhost|127\.0\.0\.1/i.test(href)) {
      fail('links', `${route}: dev URL ${href}`);
    }
    const target = resolveInternalHref(href);
    if (!target || target === 'skip') continue;
    if (target === 'missing' || !fs.existsSync(target)) {
      fail('links', `${route}: broken internal link ${href}`);
    }
    if (
      indexable &&
      REDIRECT_ONLY.has(href.endsWith('/') ? href : `${href}/`)
    ) {
      fail('links', `${route}: links to redirect alias ${href} — use final URL`);
    }
  }
}

function auditSitemap() {
  const sitemapPath = path.join(dist, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    fail('technical', 'dist/sitemap.xml missing');
    return;
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
  for (const loc of locs) {
    if (!loc.startsWith(SITE_URL)) {
      fail('technical', `sitemap: non-canonical host in ${loc}`);
    }
    const pathnameForPolicy = new URL(loc).pathname;
    if (
      (pathnameForPolicy.startsWith('/blog/') && pathnameForPolicy !== '/blog/') ||
      (pathnameForPolicy.startsWith('/forum/') && pathnameForPolicy !== '/forum/')
    ) {
      fail('technical', `sitemap: blog/forum child URL should not be indexed: ${loc}`);
    }
    try {
      const pathname = new URL(loc).pathname;
      const file =
        pathname === '/'
          ? path.join(dist, 'index.html')
          : path.join(dist, pathname.slice(1), 'index.html');
      if (!fs.existsSync(file)) {
        fail('technical', `sitemap: loc has no built page ${loc}`);
      }
    } catch {
      fail('technical', `sitemap: invalid loc ${loc}`);
    }
  }
}

function runSubcommand(cmd, args, label) {
  const r = spawnSync(cmd, args, { cwd: projectRoot, stdio: 'pipe', shell: true, encoding: 'utf8' });
  if (r.status !== 0) {
    fail('build', `${label} failed:\n${r.stdout}\n${r.stderr}`);
  }
}

function runCspell() {
  const globs = [
    'content/pages/index.md',
    'content/pages/aim.md',
    'content/pages/features.md',
    'content/pages/pricing.md',
    'content/pages/cloud-dma.md',
    'content/pages/system-requirements.md',
    'src/data/faq.ts',
    'src/i18n/en.ts',
    'src/pages/404.astro',
  ];
  const r = spawnSync('npx', ['cspell', 'lint', '-c', 'cspell.json', ...globs, '--no-progress'], {
    cwd: projectRoot,
    encoding: 'utf8',
    shell: true,
  });
  if (r.status !== 0) {
    const out = `${r.stdout}\n${r.stderr}`.trim();
    fail('spells', `cspell failed:\n${out.slice(0, 4000)}`);
  }
}

function textField(html, pattern) {
  return html.match(pattern)?.[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() ?? '';
}

function auditKeywords() {
  const file = path.join(projectRoot, 'keywords.json');
  if (!fs.existsSync(file)) {
    fail('keywords', 'keywords.json missing');
    return;
  }
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const pages = Array.isArray(data.pages) ? data.pages : [];
  const seen = new Map();
  const covered = new Set();

  for (const page of pages) {
    const route = page.path;
    const primary = String(page.primary_keyword ?? '').trim();
    const key = primary.toLowerCase();
    if (!key) {
      fail('keywords', `${route}: missing primary keyword`);
      continue;
    }
    if (seen.has(key)) {
      fail('keywords', `duplicate primary "${primary}" on ${seen.get(key)} and ${route}`);
    } else {
      seen.set(key, route);
    }
    if (!INDEXABLE_MONEY_ROUTES.includes(route)) {
      fail('keywords', `${route}: keywords.json page is not an indexable money route`);
      continue;
    }
    covered.add(route);
    const htmlFile =
      route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
    if (!fs.existsSync(htmlFile)) {
      fail('keywords', `${route}: built page missing`);
      continue;
    }
    const html = fs.readFileSync(htmlFile, 'utf8');
    const title = textField(html, /<title>([^<]*)<\/title>/i);
    const h1 = textField(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const desc = textField(html, /name="description" content="([^"]*)"/i);
    for (const [label, value] of [
      ['title', title],
      ['h1', h1],
      ['description', desc],
    ]) {
      if (!value.toLowerCase().includes(key)) {
        fail('keywords', `${route}: primary "${primary}" missing from ${label}`);
      }
    }
    if (title && h1 && title === h1) {
      fail('keywords', `${route}: title and h1 are identical`);
    }
  }

  for (const route of INDEXABLE_MONEY_ROUTES) {
    if (!covered.has(route)) fail('keywords', `${route}: missing from keywords.json`);
  }
}

function bodyAnchors(mainHtml) {
  const links = [];
  let i = 0;
  while ((i = mainHtml.indexOf('<a', i)) !== -1) {
    const next = mainHtml[i + 2] ?? '';
    if (!/[\s>/]/.test(next)) {
      i += 2;
      continue;
    }
    let j = i + 2;
    let quote = '';
    for (; j < mainHtml.length; j += 1) {
      const char = mainHtml[j];
      if (quote) {
        if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === '>') break;
    }
    const tag = mainHtml.slice(i, j);
    const hrefMatch = tag.match(/href="([^"]+)"/);
    const close = mainHtml.indexOf('</a>', j);
    const text = mainHtml
      .slice(j + 1, close === -1 ? j + 1 : close)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    i = (close === -1 ? j : close) + 1;
    if (!hrefMatch) continue;
    links.push({ href: hrefMatch[1], text });
  }
  return links;
}

function auditBodyDestinations() {
  for (const route of INDEXABLE_MONEY_ROUTES) {
    const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
    if (!fs.existsSync(file)) continue;
    let main = fs.readFileSync(file, 'utf8');
    const start = main.indexOf('<main');
    const end = main.indexOf('</main>');
    if (start === -1 || end === -1) continue;
    main = main.slice(start, end).replace(/<nav[^>]*aria-label="Breadcrumb"[\s\S]*?<\/nav>/i, '');
    const counts = new Map();
    for (const link of bodyAnchors(main)) {
      let href = link.href.split('#')[0];
      if (!href.startsWith('/') || href.startsWith('/go/')) continue;
      if (!href.endsWith('/') && !href.includes('.')) href = `${href}/`;
      const hits = counts.get(href) ?? [];
      hits.push(link.text || href);
      counts.set(href, hits);
    }
    for (const [href, hits] of counts) {
      if (href === route) {
        fail('links', `${route}: body links to itself (${hits.join(' | ')})`);
      } else if (hits.length > 1) {
        fail('links', `${route}: ${href} linked ${hits.length} times from the body (${hits.join(' | ')})`);
      }
    }
  }
}

const SHARE_HOSTS = ['twitter.com', 'facebook.com', 't.me', 'reddit.com', 'wa.me', 'api.whatsapp.com', 'x.com'];

function isShareHref(href) {
  return SHARE_HOSTS.some((host) => href.includes(host));
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function auditAnchorRules() {
  const file = path.join(projectRoot, 'audit', 'anchor-inventory.json');
  if (!fs.existsSync(file)) {
    fail('links', 'anchor inventory missing');
    return;
  }
  const anchors = JSON.parse(fs.readFileSync(file, 'utf8')).anchors ?? [];
  const generic = new Set([
    'click here', 'here', 'read more', 'learn more', 'more', 'view', 'see more',
    'details', 'continue', 'this page', 'link',
  ]);
  const bodySeen = new Map();
  for (const anchor of anchors) {
    if (anchor.region !== 'body' || isShareHref(anchor.href)) continue;
    if (anchor.href.startsWith('mailto:') || anchor.href.startsWith('tel:')) continue;
    const words = wordCount(anchor.normalized);
    if (words < 2 || words > 7 || generic.has(anchor.normalized)) {
      fail('links', `${anchor.page}: body anchor length/generic "${anchor.text}"`);
    }
    const prior = bodySeen.get(anchor.normalized);
    if (prior && !(prior.page === anchor.page && prior.href === anchor.href)) {
      fail('links', `duplicate body anchor "${anchor.text}" on ${prior.page} and ${anchor.page}`);
    } else if (!prior) {
      bodySeen.set(anchor.normalized, { page: anchor.page, href: anchor.href });
    }
  }

  const chrome = anchors.filter((a) => a.region !== 'body' && a.normalized !== '[site name]');
  const byHref = new Map();
  for (const anchor of chrome) {
    if (anchor.href.startsWith('http') || anchor.href.startsWith('mailto:')) continue;
    if (!byHref.has(anchor.href)) byHref.set(anchor.href, new Set());
    byHref.get(anchor.href).add(anchor.normalized);
  }
  for (const [href, labels] of byHref) {
    if (labels.size > 1) {
      fail('links', `chrome label mismatch for ${href}: ${[...labels].join(' / ')}`);
    }
  }
}

function auditCrossPage(files) {
  const titles = new Map();
  for (const file of files) {
    const route = routeFromFile(file);
    if (!route || !AUDIT_HTML_ROUTES.has(route)) continue;
    const html = fs.readFileSync(file, 'utf8');
    if (/http-equiv="refresh"/i.test(html)) continue;
    const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '';
    if (title && titles.has(title)) {
      fail('technical', `duplicate title "${title}" on ${titles.get(title)} and ${route}`);
    } else if (title) titles.set(title, route);

    for (const tag of ['property="og:title"', 'property="og:description"', 'property="og:image"', 'name="twitter:card"']) {
      if (!html.includes(tag)) fail('technical', `${route}: missing ${tag}`);
    }

    const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? '';
    const imgRe = /<img\b[^>]*>/gi;
    let img;
    while ((img = imgRe.exec(main)) !== null) {
      const tag = img[0];
      if (!/\balt\s*=/.test(tag)) fail('technical', `${route}: image missing alt`);
      if (!/\bwidth\s*=/.test(tag) || !/\bheight\s*=/.test(tag)) {
        fail('technical', `${route}: image missing width or height`);
      }
    }

    const hrefRe = /<a\b[^>]*href\s*=\s*["'](https?:\/\/[^"']+)["'][^>]*>/gi;
    let link;
    while ((link = hrefRe.exec(html)) !== null) {
      const href = link[1];
      const tag = link[0];
      if (href.includes('example.com')) continue;
      if (!/rel\s*=\s*["'][^"']*noopener/i.test(tag)) {
        fail('links', `${route}: external link missing noopener ${href.slice(0, 80)}`);
      }
      if (href.includes('zadeyo.com') && !/rel\s*=\s*["'][^"']*sponsored/i.test(tag)) {
        fail('links', `${route}: Zadeyo link missing sponsored ${href.slice(0, 80)}`);
      }
    }
  }
}

function auditKeywordLimits() {
  const file = path.join(projectRoot, 'keywords.json');
  if (!fs.existsSync(file)) return;
  const pages = JSON.parse(fs.readFileSync(file, 'utf8')).pages ?? [];
  for (const page of pages) {
    const htmlFile =
      page.path === '/'
        ? path.join(dist, 'index.html')
        : path.join(dist, page.path.slice(1), 'index.html');
    if (!fs.existsSync(htmlFile)) continue;
    const html = fs.readFileSync(htmlFile, 'utf8');
    const main = (html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html).replace(/<[^>]+>/g, ' ');
    const words = wordCount(main);
    const text = main.toLowerCase();
    const primary = String(page.primary_keyword).toLowerCase();
    const hits = text.split(primary).length - 1;
    const cap = Math.max(3, Math.floor(words / 150));
    if (hits > cap) {
      fail('keywords', `${page.path}: primary "${page.primary_keyword}" appears ${hits} times (cap ${cap})`);
    }
  }
}

function main() {
  if (!process.env.SKIP_BUILD) {
    console.log('seo-audit: running npm run build…');
    try {
      execSync('npm run build', { cwd: projectRoot, stdio: 'inherit' });
    } catch {
      fail('build', 'npm run build failed');
    }
  } else if (!fs.existsSync(dist)) {
    fail('build', 'dist/ missing — run without SKIP_BUILD=1');
  }

  runSubcommand('node', ['scripts/verify-redirects.mjs'], 'verify-redirects');
  runSubcommand('node', ['scripts/verify-seo.mjs'], 'verify-seo');
  runSubcommand('node', ['scripts/verify-unique-copy.mjs'], 'verify-unique-copy');
  runSubcommand('node', ['scripts/verify-images.mjs'], 'verify-images');
  runSubcommand('node', ['scripts/verify-anchor-text.mjs'], 'verify-anchor-text');
  runSubcommand('node', ['scripts/build-anchor-inventory.mjs'], 'build-anchor-inventory');

  const files = walkHtmlFiles(dist);
  for (const file of files) {
    const route = routeFromFile(file);
    if (!route) continue;
    const html = fs.readFileSync(file, 'utf8');
    if (/http-equiv="refresh"/i.test(html) && /Redirecting to:/i.test(html)) continue;
    auditPage(route, html, file);
  }

  if (fs.existsSync(path.join(dist, '404.html'))) {
    const html = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
    if (!html.includes('<title>')) {
      fail('hygiene', '404 page: missing title');
    }
  } else {
    fail('links', 'dist/404.html missing');
  }

  auditCrossPage(files);
  auditSitemap();
  auditKeywords();
  auditKeywordLimits();
  auditBodyDestinations();
  auditAnchorRules();
  runCspell();

  const total = Object.values(BY_CATEGORY).reduce((n, arr) => n + arr.length, 0);
  if (total === 0) {
    console.log('seo-audit: OK — all checks passed');
    process.exit(0);
  }

  console.error('seo-audit failed:\n');
  for (const [cat, items] of Object.entries(BY_CATEGORY)) {
    if (!items.length) continue;
    console.error(`## ${cat}`);
    for (const msg of items) console.error(`  - ${msg}`);
    console.error('');
  }
  process.exit(1);
}

main();
