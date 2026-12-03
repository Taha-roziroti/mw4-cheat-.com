import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const source = path.join(publicDir, 'brand', 'favicon-source.png');
const BRAND_LABEL = 'enshrouded-cheats.com';

if (!fs.existsSync(source)) {
  throw new Error(`Missing logo source: ${source}`);
}

function resizeToSquare(size) {
  return sharp(source).resize(size, size, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  }).png();
}

await resizeToSquare(180).toFile(path.join(publicDir, 'apple-touch-icon.png'));
await resizeToSquare(32).toFile(path.join(publicDir, 'favicon-32.png'));
await resizeToSquare(16).toFile(path.join(publicDir, 'favicon-16.png'));
await resizeToSquare(32).toFile(path.join(publicDir, 'favicon.ico'));

const png180 = await resizeToSquare(180).toBuffer();
const base64 = png180.toString('base64');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" role="img" aria-label="${BRAND_LABEL}">
  <image href="data:image/png;base64,${base64}" width="180" height="180"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(publicDir, 'logo.svg'), faviconSvg, 'utf8');

console.log('Brand icons generated from public/brand/favicon-source.png');
