import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { checkoutRedirectLines } from '../src/config/checkout-redirects.mjs';

/** Keep in sync with src/data/site.ts KEYWORD_REDIRECTS */
const KEYWORD_REDIRECTS = [
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/hwid-spoofer', '/rust-hwid-spoofer/'],
  ['/hwid-spoofer/', '/rust-hwid-spoofer/'],
  ['/blog', '/'],
  ['/blog/', '/'],
  ['/cloud-dma-setup', '/cloud-dma-for-rust/'],
  ['/cloud-dma-setup/', '/cloud-dma-for-rust/'],
  ['/guides/cloud-dma-setup', '/cloud-dma-for-rust/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma-for-rust/'],
  ['/guides/system-requirements', '/cloud-dma-for-rust/'],
  ['/guides/system-requirements/', '/cloud-dma-for-rust/'],
  ['/enshrouded-esp', '/rust-esp-cheats/'],
  ['/enshrouded-esp/', '/rust-esp-cheats/'],
  ['/enshrouded-aimbot', '/rust-aimbot/'],
  ['/enshrouded-aimbot/', '/rust-aimbot/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];

const ASTRO_REDIRECTS = [
  ["'/guides/system-requirements/': '/cloud-dma-for-rust/'", 'legacy system requirements'],
  ["'/guides/cloud-dma-setup/': '/cloud-dma-for-rust/'", 'legacy cloud setup'],
  ["'/cloud-dma-setup/': '/cloud-dma-for-rust/'", 'cloud setup'],
  ["'/enshrouded-esp/': '/rust-esp-cheats/'", 'esp alias'],
  ["'/enshrouded-aimbot/': '/rust-aimbot/'", 'aimbot alias'],
  ["'/contact/': '/support/'", 'contact alias'],
];

const errors = [];

const astroConfig = fs.readFileSync(path.join(process.cwd(), 'astro.config.mjs'), 'utf8');
for (const [snippet, label] of ASTRO_REDIRECTS) {
  if (!astroConfig.includes(snippet)) {
    errors.push(`astro.config.mjs missing ${label}: ${snippet}`);
  }
}
const protectedCanonicals = [
  '/',
  '/rust-esp-cheats/',
  '/rust-aimbot/',
  '/rust-no-recoil/',
  '/rust-cheat-price/',
  '/cloud-dma-for-rust/',
  '/rust-hwid-spoofer/',
  '/rust-cheats-review/',
];
for (const canonical of protectedCanonicals) {
  if (astroConfig.includes(`'${canonical}':`)) {
    errors.push(`astro.config.mjs must not redirect the canonical ${canonical} page`);
  }
}

for (const [from, to] of KEYWORD_REDIRECTS) {
  const mapped = PATH_REDIRECTS.get(from);
  if (mapped !== to) {
    errors.push(`PATH_REDIRECTS["${from}"] expected "${to}" got "${mapped ?? 'undefined'}"`);
  }
}

const redirectsFile = path.join(process.cwd(), 'public', '_redirects');
if (!fs.existsSync(redirectsFile)) {
  errors.push('public/_redirects missing');
} else {
  const text = fs.readFileSync(redirectsFile, 'utf8');
  for (const [from, to] of KEYWORD_REDIRECTS) {
    if (!text.includes(from) || !text.includes(to)) {
      errors.push(`_redirects missing alias ${from} → ${to}`);
    }
  }

  for (const line of checkoutRedirectLines()) {
    const [from, to] = line.split(/\s+/);
    if (!text.includes(from) || !text.includes(to)) {
      errors.push(`_redirects missing checkout ${from} → ${to}`);
    }
  }

  const seen = new Map();
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const from = line.split(/\s+/)[0];
    seen.set(from, (seen.get(from) ?? 0) + 1);
  }
  for (const [from, count] of seen) {
    if (count > 1) errors.push(`_redirects duplicate rule for ${from} (${count}x)`);
  }
}

if (errors.length) {
  console.error('verify-redirects failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log('verify-redirects: OK');
