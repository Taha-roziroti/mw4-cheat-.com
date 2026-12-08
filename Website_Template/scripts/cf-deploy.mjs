import { existsSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const distIndex = path.join(root, 'dist', 'index.html');
const wranglerToml = path.join(root, 'wrangler.toml');

if (!existsSync(distIndex)) {
  console.error('cf-deploy: dist/index.html missing — build must finish before deploy.');
  process.exit(1);
}

if (!existsSync(wranglerToml)) {
  console.error('cf-deploy: wrangler.toml missing — refuse Workers auto-config.');
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
if (deps['@astrojs/cloudflare']) {
  console.error(
    'cf-deploy: @astrojs/cloudflare must not be installed (static site only).',
  );
  process.exit(1);
}

console.log('cf-deploy: uploading dist/ via wrangler (static assets, no rebuild).');
execSync('wrangler deploy', { stdio: 'inherit' });