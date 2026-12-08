import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
import { remarkAffiliate } from './scripts/remark-affiliate.mjs';
import { remarkContentPlaceholders } from './scripts/remark-content-placeholders.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  redirects: {
    '/contact/': '/support/',
    '/guides/cloud-dma-setup/': '/blog/mw4-cheat-setup-guide/',
    '/cloud-dma-setup/': '/blog/mw4-cheat-setup-guide/',
    '/guides/system-requirements/': '/blog/mw4-cheat-setup-guide/',
    '/system-requirements/': '/blog/mw4-cheat-setup-guide/',
    '/features/': '/blog/mw4-cheat-features/',
    '/aim/': '/blog/mw4-cheat-features/',
    '/esp/': '/blog/mw4-esp-explained/',
    '/aimbot/': '/blog/mw4-cheat-features/',
    '/weapon-control/': '/blog/mw4-cheat-features/',
    '/pricing/': '/mw4-cheats/',
    '/review/': '/',
    '/cheats/': '/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/mw4-cheats/',
    '/best-mw4-cheats/': '/mw4-cheats/',
    '/blog/': '/faq/',
    '/forum/': '/faq/',
    '/affiliate-disclosure/': '/about/',
    '/r6-esp/': '/blog/mw4-esp-explained/',
    '/r6-aimbot/': '/blog/mw4-cheat-features/',
    '/r6-cheat-pricing/': '/mw4-cheats/',
    '/r6-cheat-requirements/': '/blog/mw4-cheat-setup-guide/',
    '/feature-a/': '/blog/mw4-cheat-features/',
    '/feature-b/': '/blog/mw4-cheat-features/',
    '/requirements/': '/blog/mw4-cheat-setup-guide/',
    '/trainer-alternatives/': '/mw4-cheats/',
  },
  markdown: {
    remarkPlugins: [remarkContentPlaceholders, remarkAffiliate],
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