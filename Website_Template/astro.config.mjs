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
    '/blog/': '/',
    '/guides/cloud-dma-setup/': '/addon/',
    '/cloud-dma-setup/': '/addon/',
    '/guides/system-requirements/': '/requirements/',
    '/system-requirements/': '/requirements/',
    '/features/': '/feature-a/',
    '/aim/': '/feature-b/',
    '/esp/': '/feature-a/',
    '/aimbot/': '/feature-b/',
    '/weapon-control/': '/feature-b/',
    '/review/': '/',
    '/cheats/': '/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/',
    '/affiliate-disclosure/': '/about/',
    '/cloud-dma/': '/addon/',
    '/hwid-spoofer/': '/utility/',
    '/r6-esp/': '/feature-a/',
    '/r6-aimbot/': '/feature-b/',
    '/r6-cheat-pricing/': '/pricing/',
    '/r6-cheat-requirements/': '/requirements/',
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
    inlineStylesheets: 'auto',
  },
});