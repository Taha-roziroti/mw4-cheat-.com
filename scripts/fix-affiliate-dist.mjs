import fs from 'node:fs';
import path from 'node:path';
import { CHECKOUT_URLS } from '../src/config/checkout-redirects.mjs';

const dist = path.join(process.cwd(), 'dist');
const PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

function hrefForFile(file) {
  const rel = file.replace(/\\/g, '/');
  if (rel.includes('cloud-dma')) return CHECKOUT_URLS.cloudDma;
  if (rel.includes('hwid-spoofer')) return CHECKOUT_URLS.hwidSpoofer;
  if (rel.includes('skin-changer')) return CHECKOUT_URLS.skinChanger;
  if (rel.includes('game-accounts')) return CHECKOUT_URLS.ugc;
  if (rel.includes('mw4-cheats')) return CHECKOUT_URLS.mainProduct;
  return '/go/';
}

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, files);
    else if (ent.name.endsWith('.html')) files.push(p);
  }
  return files;
}

let count = 0;
for (const file of walk(dist)) {
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes(PLACEHOLDER)) continue;
  const href = hrefForFile(file);
  html = html.replaceAll(`href="${PLACEHOLDER}"`, `href="${href}"`);
  html = html.replaceAll(`href='${PLACEHOLDER}'`, `href='${href}'`);
  fs.writeFileSync(file, html, 'utf8');
  count += 1;
}

console.log(`fix-affiliate-dist: patched ${count} HTML file(s)`);