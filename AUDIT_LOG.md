# Audit log

Site: `https://example.com`. Stack: Astro static build, Tailwind 4, `public/_redirects`, `astro.config.mjs` redirects, Cloudflare `functions/_middleware.js`.

Keyword source: `keywords.json`, one primary per money page. Pass 1 replaced the old placeholder map.

## Decisions

- Anchor regions are `header`, `footer`, `breadcrumb`, `toc`, and `body`. Header and footer are the `<header>` and `<footer>` elements. Breadcrumb is the nav whose aria-label contains "breadcrumb". Toc is an in-page contents nav. Body is every other link inside `<main>`. Visible text is what counts. An aria-label does not replace it.
- Affiliate bridges: `/go/main-product/`, `/go/cloud-dma/`, and `/go/hwid-spoofer/` send the browser straight to the Zadeyo URLs the user supplied. They stay out of the sitemap. The `/go/` hub is the product chooser, not a redirect. Those `/go/*` paths are the only allowed internal links that are not the final content URL. Source files keep the token `AFFILIATE_LINK_PLACEHOLDER`; the build injects the real URLs. Do not invent new affiliate URLs.
- Real page copy the user supplied stays factual. Keyword fixes may add the missing primary phrase to a description or heading only when the audit requires it, without new claims.
- Do not push or deploy.
- A chrome label may appear twice in the header when both copies point at the same URL (desktop and mobile menus).
- The logo link is the brand name, not a nav label, so it does not have to match the breadcrumb "Home".
- Share buttons are exempt from the 2–7 word anchor cap. Their names include the page title so each destination stays unique.
- The primary-keyword count inside `<main>` allows 3 hits (H1, opening, and one H2). More than that fails.

## Pass 0 (baseline)

Dist was built immediately before this log (`npm run build`, exit 0). Baseline crawl uses that dist (`SKIP_BUILD=1`).

Command: `SKIP_BUILD=1 npm run audit` after a successful `npm run build`. Exit 1.

Open issues: 15 false “redirect alias” hits on `/hwid-spoofer/` (that path is a real page), 3 duplicate body destinations, homepage description at 102 characters, the word “placeholder” on five pages, 18 cspell misses, and `keywords.json` still pointing at the old routes.

## Pass 1

Fixed the keyword map, put each primary phrase in its meta description, removed the duplicate homepage and Cloud DMA body links, stopped treating `/hwid-spoofer/` as a redirect, limited the placeholder check to visible text, and added the real brand names to the spellcheck list. About and FAQ no longer say “placeholder”.

Command: `npm run audit`. Exit 0. Evidence: `audit/pass-1.txt` ends with `seo-audit: OK — all checks passed`.

Final verification (two more clean audits, then Lighthouse) is still ahead. Do not treat this pass as done.

## Pass 2

Added the anchor-inventory rules and a primary-keyword cap to `scripts/seo-audit.mjs`. Footer labels now match the header. Checkout buttons and the legal-page links use unique wording. Share buttons and mail links are exempt from the 2–7 word cap, as recorded in Decisions. The primary phrase may appear 3 times in the main text (H1, opening, and one H2).

Command: `npm run audit`. Exit 0. Evidence: `audit/pass-2.txt` ends with `seo-audit: OK — all checks passed`.

Lighthouse and two unchanged re-runs are still required.

## Pass 3

Pointed the Lighthouse template list at the live routes (`/`, `/r6-esp/`, `/r6-cheat-pricing/`, `/cloud-dma/`, `/r6-cheat-requirements/`, `/faq/`, `/404.html`). Added cross-page checks for a unique title, Open Graph and Twitter tags, image width and height, and `rel="sponsored noopener"` on Zadeyo links. The dist post-process now adds that rel to markdown affiliate links that the compiler emits without it. Script checks freeze here except for bugfixes.

Commands: `npm run audit` three times in a row, no file edits between them. All exit 0. Evidence: `audit/pass-3.txt`, `audit/pass-3b.txt`, and `audit/pass-3c.txt` each end with `seo-audit: OK — all checks passed`.

`npm run audit:perf` (median of 3, mobile and desktop, floor 95) is still running. Do not treat the goal as done until those scores are logged.
