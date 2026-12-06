import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

function hrefForFile(file) {
  const rel = file.replace(/\\/g, '/');
  if (rel.includes('hwid-spoofer')) return '/go/hwid-spoofer/';
  return '/go/main-product/';
}

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, files);
    else if (ent.name.endsWith('.html')) files.push(p);
  }
  return files;
}

function withSponsoredRel(tag) {
  if (/rel\s*=\s*["'][^"']*sponsored/i.test(tag) && /noopener/i.test(tag)) return tag;
  if (/rel\s*=\s*"([^"]*)"/i.test(tag)) {
    return tag.replace(/rel\s*=\s*"([^"]*)"/i, (all, rel) => {
      const parts = new Set(rel.split(/\s+/).filter(Boolean));
      parts.add('sponsored');
      parts.add('noopener');
      return `rel="${[...parts].join(' ')}"`;
    });
  }
  return tag.replace(/<a\b/i, '<a rel="sponsored noopener"');
}

let count = 0;
for (const file of walk(dist)) {
  let html = fs.readFileSync(file, 'utf8');
  let changed = false;
  if (html.includes(PLACEHOLDER)) {
    const href = hrefForFile(file);
    html = html.replaceAll(`href="${PLACEHOLDER}"`, `href="${href}"`);
    html = html.replaceAll(`href='${PLACEHOLDER}'`, `href='${href}'`);
    changed = true;
  }
  const next = html.replace(/<a\b[^>]*href="https:\/\/zadeyo\.com[^"]*"[^>]*>/gi, withSponsoredRel);
  if (next !== html) {
    html = next;
    changed = true;
  }
  if (!changed) continue;
  fs.writeFileSync(file, html, 'utf8');
  count += 1;
}

console.log(`fix-affiliate-dist: patched ${count} HTML file(s)`);
