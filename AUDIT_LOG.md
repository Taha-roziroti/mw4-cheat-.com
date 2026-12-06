# Audit log

Site: `https://example.com`. Stack: Astro static build, Tailwind 4, `public/_redirects`, `astro.config.mjs` redirects, Cloudflare `functions/_middleware.js`.

Keyword source: the seven-page map already on the live pages (one primary each). `keywords.json` is still the old placeholder map and is not trusted until pass 1 replaces it.

## Decisions

- Anchor regions are `header`, `footer`, `breadcrumb`, `toc`, and `body`. Header and footer are the `<header>` and `<footer>` elements. Breadcrumb is the nav whose aria-label contains "breadcrumb". Toc is an in-page contents nav. Body is every other link inside `<main>`. Visible text is what counts. An aria-label does not replace it.
- Affiliate bridges: `/go/main-product/`, `/go/cloud-dma/`, and `/go/hwid-spoofer/` send the browser straight to the Zadeyo URLs the user supplied. They stay out of the sitemap. The `/go/` hub is the product chooser, not a redirect. Those `/go/*` paths are the only allowed internal links that are not the final content URL. Source files keep the token `AFFILIATE_LINK_PLACEHOLDER`; the build injects the real URLs. Do not invent new affiliate URLs.
- Real page copy the user supplied stays factual. Keyword fixes may add the missing primary phrase to a description or heading only when the audit requires it, without new claims.
- Do not push or deploy.

## Pass 0 (baseline)

Dist was built immediately before this log (`npm run build`, exit 0). Baseline crawl uses that dist (`SKIP_BUILD=1`).

Command: `SKIP_BUILD=1 npm run audit` after a successful `npm run build`. Exit 1.

Open issues: 15 false “redirect alias” hits on `/hwid-spoofer/` (that path is a real page), 3 duplicate body destinations, homepage description at 102 characters, the word “placeholder” on five pages, 18 cspell misses, and `keywords.json` still pointing at the old routes.

## Pass 1

Fixed the keyword map, put each primary phrase in its meta description, removed the duplicate homepage and Cloud DMA body links, stopped treating `/hwid-spoofer/` as a redirect, limited the placeholder check to visible text, and added the real brand names to the spellcheck list. About and FAQ no longer say “placeholder”.

Command: `npm run audit`. Exit 0. Evidence: `audit/pass-1.txt` ends with `seo-audit: OK — all checks passed`.

Final verification (two more clean audits, then Lighthouse) is still ahead. Do not treat this pass as done.
