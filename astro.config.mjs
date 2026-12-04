import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  redirects: {
    '/contact/': '/support/',
    '/hwid-spoofer/': '/rust-hwid-spoofer/',
    '/blog/': '/',
    '/guides/cloud-dma-setup/': '/cloud-dma-for-rust/',
    '/cloud-dma-setup/': '/cloud-dma-for-rust/',
    '/cloud-dma/': '/cloud-dma-for-rust/',
    '/guides/system-requirements/': '/cloud-dma-for-rust/',
    '/system-requirements/': '/cloud-dma-for-rust/',
    '/enshrouded-esp/': '/rust-esp-cheats/',
    '/enshrouded-aimbot/': '/rust-aimbot/',
    '/features/': '/rust-esp-cheats/',
    '/aim/': '/rust-aimbot/',
    '/pricing/': '/rust-cheat-price/',
    '/review/': '/rust-cheats-review/',
    '/cheats/': '/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/',
    '/affiliate-disclosure/': '/about/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/unslop/**'],
      },
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap')) return 'vendor-gsap';
            if (id.includes('node_modules/lenis')) return 'vendor-lenis';
          },
        },
      },
    },
  },
  build: {
    /** External CSS when large — better cache reuse than inlining on every HTML file. */
    inlineStylesheets: 'auto',
  },
});
