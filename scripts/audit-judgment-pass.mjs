import fs from 'node:fs';

const routes = [
  '/',
  '/rust-esp-cheats/',
  '/rust-aimbot/',
  '/rust-no-recoil/',
  '/rust-cheat-price/',
  '/cloud-dma-for-rust/',
  '/rust-hwid-spoofer/',
  '/rust-cheats-review/',
  '/faq/',
  '/forum/',
];
const kw = JSON.parse(fs.readFileSync('keywords.json', 'utf8'));
const byPath = Object.fromEntries(kw.pages.map((p) => [p.path, p.primary_keyword]));

function html(route) {
  const f = route === '/' ? 'dist/index.html' : `dist${route}index.html`;
  return fs.readFileSync(f, 'utf8');
}

function articleText(pageHtml) {
  const a =
    pageHtml.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] ??
    pageHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ??
    '';
  return a
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

for (const r of routes) {
  const h = html(r);
  const title = (h.match(/<title>([^<]*)/)?.[1] ?? '').replace(/&amp;/g, '&');
  const h1 = (h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const body = articleText(h);
  const words = body.split(/\s+/).filter(Boolean);
  const first100 = words.slice(0, 100).join(' ').toLowerCase();
  const primary = (byPath[r] || '').toLowerCase();
  console.log(
    JSON.stringify({
      r,
      titleEqH1: title === h1,
      primaryInFirst100: primary ? first100.includes(primary) : null,
      words: words.length,
      imgSugg: /Image alt-text suggestions/i.test(body),
      needsInfo: /NEEDS INFO/i.test(body),
      robots: h.match(/name="robots" content="([^"]*)"/i)?.[1] ?? '',
    }),
  );
}
