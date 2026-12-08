import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { checkoutRedirectLines } from '../src/config/checkout-redirects.mjs';

const lines = [];
for (const [from, to] of PATH_REDIRECTS) {
  lines.push(`${from} ${to} 301`);
}
lines.push('');
lines.push(...checkoutRedirectLines());
lines.push('');

const file = path.join(process.cwd(), 'public', '_redirects');
fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log(`Wrote ${lines.length} redirect lines`);
