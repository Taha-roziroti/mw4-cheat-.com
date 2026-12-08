import fs from 'node:fs';

const pairs = [
  ['src/data/previewImages.ts', 'Website_Template/src/data/previewImages.ts'],
  ['src/data/checkoutChooserIntro.ts', 'Website_Template/src/data/checkoutChooserIntro.ts'],
  ['src/data/sitemap-lastmod.json', 'Website_Template/src/data/sitemap-lastmod.json'],
  ['src/config/sitemap.ts', 'Website_Template/src/config/sitemap.ts'],
];

for (const [from, to] of pairs) {
  const text = fs
    .readFileSync(from, 'utf8')
    .replaceAll('/cloud-dma/', '/addon/')
    .replaceAll('/hwid-spoofer/', '/utility/');
  fs.writeFileSync(to, text);
}

let pageSeo = fs.readFileSync('Website_Template/src/config/pageSeo.ts', 'utf8');
pageSeo = pageSeo
  .replaceAll("'/cloud-dma/'", "'/addon/'")
  .replaceAll("'/hwid-spoofer/'", "'/utility/'")
  .replaceAll('Cloud DMA overview', 'Add-on overview')
  .replaceAll('HWID utility overview', 'Utility overview');
fs.writeFileSync('Website_Template/src/config/pageSeo.ts', pageSeo);

console.log('Synced template path aliases (addon/utility).');