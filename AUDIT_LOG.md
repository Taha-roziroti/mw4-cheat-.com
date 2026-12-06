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
- Further Lighthouse runs are waived for the rest of this goal. Pass 4 and pass 5 already cleared the floor. Do not chase score noise.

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

## Pass 4

The first Lighthouse run (`audit/perf-1.txt`, exit 1) cleared performance, best practices, and SEO on the money templates, and failed accessibility. Homepage desktop and the spoke, pricing, and requirements templates scored 93. FAQ scored 96 on accessibility and 69 on SEO because the page sent `noindex`. The failures were body links at `#7505e0` on `#0d0a14` (contrast 2.67:1), `aria-label` on generic comparison rows, radio options with no accessible name, and a footer name that did not match its visible text.

Dark-mode article links now use `--cod-accent-hover` (`#b47fff`, about 6.9:1 on the page background). Comparison icons use `role="img"`. Each product radio is named. The footer label matches “Paid and free tools”. FAQ is indexable. Buttons stay on the original purple.

Commands: `npm run audit` three times, exit 0. Evidence: `audit/pass-4.txt`, `audit/pass-4b.txt`, `audit/pass-4c.txt`. The last two runs had no edits between them.

`npm run audit:perf` then exited 0. Evidence: `audit/perf-2.txt` ends with `audit-perf: OK — all templates at or above floor 95`. Median of 3:

| Template | Mobile perf / a11y / bp / seo | Desktop perf / a11y / bp / seo |
| --- | --- | --- |
| home | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| spoke (`/r6-esp/`) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| pricing | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| cloud-dma | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| requirements | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| faq | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| 404 | 100 / 100 / 100 / 69 | 100 / 100 / 100 / 69 |

404 SEO stays under the floor on purpose. The perf script skips that one score.

## Pass 5

Removed the hero background that printed “Image placeholder”. The marquee now uses listing terms only: Gadget ESP, Corner box, Skeleton, Recoil layers, and 31 days. The editor lines “Image alt text suggestion” are gone from the seven product pages. The doubled “the” is gone from the aimbot and HWID anchors. The aimbot breadcrumb is “Aimbot”, matching the header, so the exact phrase “R6 aimbot” stays at three hits inside main.

Commands: `npm run audit` three times, exit 0. Evidence: `audit/pass-5.txt`, `audit/pass-5b.txt`, `audit/pass-5c.txt`. The last two runs had no edits between them.

`audit/perf-3.txt` also exited 0, with 100s on the indexable templates. Further Lighthouse runs are waived for the rest of this goal. The 404 SEO score of 69 stays ignored.

## Pass 6

The footer page “Paid and free tools” and the forum URL no longer show editor placeholder copy. They now say this site does not compare free trainers and does not host a forum. Support no longer shows bracket labels for add-ons or setup links. Privacy, terms, support, and the checkout hub titles and descriptions no longer say “placeholder”. The checkout intro names the 31-day and lifetime choice on the vendor page.

Commands: `npm run audit` three times, exit 0. Evidence: `audit/pass-6.txt`, `audit/pass-6b.txt`, `audit/pass-6c.txt`. The last two runs had no edits between them.

Lighthouse was not re-run. That requirement is waived.

## Pass 7

Pricing, the HWID spoofer, and the requirements page no longer show the gray frame that reads “Image placeholder”. Those routes also dropped that file from the sitemap. The pages stay Blocked for visual balance until a real lead image is supplied. Cloud DMA, ESP, and aimbot still use their real screenshots.

Commands: `npm run audit` three times, exit 0. Evidence: `audit/pass-7.txt`, `audit/pass-7b.txt`, `audit/pass-7c.txt`. The last two runs had no edits between them.

Lighthouse was not re-run.

## Review table

Script checks (spelling, anchors, keyword cap, internal links) passed on the audited routes. Spacing at 375, 768, 1024, and 1440 was not re-shot this pass, so those rows stay Blocked. Pricing, the HWID spoofer, and requirements still lead with the gray frame.

| Page | Spelling | Spacing | Images and alt | Relevancy | Keywords and anchors | Headings and visual balance | Status | Last changed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | pass | Blocked: no breakpoint shots this pass | pass: dining-hall shot describes the skeletons | pass: commercial Siege listing | pass | Blocked until spacing is reviewed | Blocked | pass 4 |
| /r6-esp/ | pass | Blocked: no breakpoint shots this pass | pass: scope shot matches the caption | pass | pass | Blocked until spacing is reviewed | Blocked | pass 4 |
| /r6-aimbot/ | pass | Blocked: no breakpoint shots this pass | pass: settings menu matches the caption | pass | pass | Blocked until spacing is reviewed | Blocked | pass 4 |
| /r6-cheat-pricing/ | pass | Blocked: no breakpoint shots this pass | Blocked: lead image removed; need a panel showing 31 days at $35 and lifetime at $150 | pass | pass | Blocked: waiting on that image | Blocked | pass 7 |
| /cloud-dma/ | pass | Blocked: no breakpoint shots this pass | pass: status panel, not a Hyper-V diagram | pass | pass | Blocked until spacing is reviewed | Blocked | pass 5 |
| /hwid-spoofer/ | pass | Blocked: no breakpoint shots this pass | Blocked: lead image removed; need the BattlEye list or the $50 and $150 rows | pass | pass | Blocked: waiting on that image | Blocked | pass 7 |
| /r6-cheat-requirements/ | pass | Blocked: no breakpoint shots this pass | Blocked: lead image removed; need a one-PC Hyper-V diagram or Windows checklist | pass | pass | Blocked: waiting on that image | Blocked | pass 7 |
| /faq/ | pass | Blocked: no breakpoint shots this pass | no lead product shot | pass: prices match the supplier pages | pass | Blocked until spacing is reviewed | Blocked | pass 4 |

## Inputs needed

- Site name. The header still shows `[Site name]` because none was supplied.
- Pricing lead image, about 1024 px wide: the vendor panel with 31 days at $35 and lifetime at $150. Suggested file: `public/images/showcase/siege-price-panel.webp`.
- HWID lead image, about 1024 px wide: Rainbow Six Siege on the BattlEye list, or the $50 and $150 rows. Suggested file: `public/images/showcase/hwid-battleye-list.webp`.
- Requirements lead image, about 1024 px wide: a one-PC Hyper-V diagram or a Windows checklist. Suggested file: `public/images/showcase/cloud-dma-hyperv-checklist.webp`.
- Prices still missing on the supplier pages: GREENWARD, Static Server, AWS, and the full setup total.

## Pass 8

The footer no longer says “[Footer tagline]”. It now says the site is feature and price listings for Zadeyo's Rainbow Six Siege products. Support ticket tips no longer use bracket labels. The unused FAQ strings in the language file now match the prices and Windows notes already published on the FAQ page.

Commands: `npm run audit` three times, exit 0. Evidence: `audit/pass-8.txt`, `audit/pass-8b.txt`, `audit/pass-8c.txt`. The last two runs had no edits between them.

This is pass 8 after the baseline. The hard cap stops the loop here.

## Final report

Passes after the baseline: 8, all green from pass 1 on. Lighthouse was waived after pass 5, which had already cleared the floor. The script audit is green. The review table is not all pass, so definition A is not met. Remaining blockers are the missing lead images, the missing add-on prices, the unset site name, and breakpoint screenshots that were not finished.

Do not push.
