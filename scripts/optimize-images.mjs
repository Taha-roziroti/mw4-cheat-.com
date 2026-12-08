import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
/** Only native master widths. Do not emit 320–960 crops (they look soft when scaled up). */
const widths = [1920, 2560, 3840];
const dirs = ['public/images/showcase', 'public/images/hero', 'public/images/gameplay'];

/** Cloudflare Pages sets CF_PAGES=1; skip heavy sharp pass when variants are already committed. */
const skipOnCi =
  process.env.CF_PAGES === '1' ||
  process.env.CLOUDFLARE_PAGES === '1' ||
  process.env.SKIP_IMAGE_OPTIMIZE === '1';

function variantsExist(dir, base) {
  return widths.every((w) => fs.existsSync(path.join(dir, `${base}-${w}.webp`)));
}

async function optimizeDir(relativeDir, { pngOnly = true } = {}) {
  const dir = path.join(root, relativeDir);
  if (!fs.existsSync(dir)) return;

  const files = fs.readdirSync(dir).filter((file) => {
    if (/-\d+\.webp$/i.test(file)) return false;
    if (pngOnly) return /\.png$/i.test(file);
    return /\.(png|webp)$/i.test(file);
  });

  for (const file of files) {
    const input = path.join(dir, file);
    const base = file.replace(/\.(png|webp)$/i, '');

    if (variantsExist(dir, base)) {
      continue;
    }
    if (skipOnCi) {
      continue;
    }

    for (const width of widths) {
      const output = path.join(dir, `${base}-${width}.webp`);
      await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(output);
      console.log(`Wrote ${path.relative(root, output)}`);
    }
  }
}

for (const dir of dirs) {
  const pngOnly =
    dir !== 'public/images/showcase' &&
    dir !== 'public/images/hero' &&
    dir !== 'public/images/gameplay';
  await optimizeDir(dir, { pngOnly });
}

if (skipOnCi) {
  console.log('Image optimization: CI/Pages fast path (existing -{width}.webp kept).');
} else {
  console.log('Image optimization complete.');
}
