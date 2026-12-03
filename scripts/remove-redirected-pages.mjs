import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';

const pagesRoot = path.resolve('src/pages');

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, acc);
    else if (ent.name.endsWith('.astro')) acc.push(full);
  }
  return acc;
}

const removed = [];
for (const file of walk(pagesRoot)) {
  const rel = path.relative(pagesRoot, file).replaceAll('\\', '/');
  if (rel.includes('[')) continue;
  let route;
  if (rel === 'index.astro') route = '/';
  else if (rel.endsWith('/index.astro')) route = `/${rel.slice(0, -'/index.astro'.length)}/`;
  else route = `/${rel.slice(0, -'.astro'.length)}/`;
  const bare = route.replace(/\/$/, '') || '/';
  if (PATH_REDIRECTS.has(route) || PATH_REDIRECTS.has(bare)) {
    fs.unlinkSync(file);
    removed.push(route);
  }
}

console.log(`Removed ${removed.length} pages`);
for (const route of removed) console.log(route);
