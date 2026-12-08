# SEO Super Booster — mw4-cheat.com

This project adapts [SEO-SUPER-BOOSTER.md](./SEO-SUPER-BOOSTER.md) (Apex template playbook) to **Modern Warfare 4** on `https://mw4-cheat.com` (apex, no `www`).

## Enforced on build

`npm run build` runs `verify-seo.mjs`, `verify-redirects.mjs`, and `generate-sitemaps.mjs`.

## MW4 mapping

| Playbook item | MW4 implementation |
|---------------|-------------------|
| Canonical host | `config/site.mjs` → `mw4-cheat.com`; `worker/index.js` strips `www` |
| Indexable routes | `INDEXABLE_SEO_ROUTES` (18 URLs) |
| Intent map | `SEO_ROUTE_INTENTS` in `src/data/site.ts` |
| `knowsAbout` (6) | `SITE_ABOUT` in `src/data/site.ts` |
| Product `@id` | `PRODUCT_ID` → `${SITE_URL}/#product` on `/mw4-cheats/` |
| Sitemap images | `buildSitemapImages()` — one `image:image` per SEO route |
| OG 1200×630 | `public/og/*.jpg` via `generate-seo-assets.mjs` |
| Commercial aliases | `public/_redirects` + `scripts/redirects.mjs` (`/buy-mw4-cheats`, etc.) |
| Reviews graph | **Not used** (no fake reviews; `verify-seo` rejects Review JSON-LD) |
| hreflang | **Not used** (US English only per project SEO audit rules) |
| Media pipeline | Placeholder WebP in `public/images/showcase/` until gameplay PNGs are supplied |

## Not in scope without assets

- `assets/gameplay/` → `prepare:media` (Apex-specific script names)
- Video sitemap entries (no `/videos/` on MW4 site yet)