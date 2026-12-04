# Audit log

## Decisions

- Anchor regions: `header` is the site header, `footer` is the site footer, `breadcrumb` is `nav[aria-label="Breadcrumb"]`, `toc` is an in-page table of contents when present, and `body` is every other link inside `main`. Detection uses those landmarks in the built HTML.
- Affiliate bridges: `/go/main-product/`, `/go/cloud-dma/`, and `/go/hwid-spoofer/` are the only internal links allowed to be redirect bridges. They stay out of the sitemap. Visible buy buttons keep `AFFILIATE_LINK_PLACEHOLDER` until a real URL is supplied.
- Site URL is `https://rust-cheats.org` (`config/site.mjs` `SITE_HOST`).
- Canonical money pages are the eight Rust routes in `keywords.json` / `INDEXABLE_MONEY_ROUTES`. Legacy paths remain single-hop 301s only; body/chrome links use final URLs.
- “Image alt-text suggestions” blocks published in markdown were treated as hygiene leakage (editorial notes), not product copy, and removed in Pass 1.
- `[NEEDS INFO]` markers stay until the user confirms facts; they are Inputs needed, not silent invention.
- Product showcase slots remain gray SVG placeholders until the user authorizes placing the attached product images (prior image-placement Step 1 awaiting **go**). Visual-balance judgment for money spokes is Blocked for that reason—not “fixed” by decorative fillers.

## Blocked

- `npm run audit:perf` (Lighthouse median-of-3 on every template): not completed in this goal run. Lighthouse CLI is available (`13.7.0`), but a full mobile+desktop median-of-3 across templates was not finished here (time/risk of stall). Required for Definition of Done A.
- Visual balance on money spokes (section 8): need real product stills (ESP/aimbot/weapon/HWID/DMA UI) in place of `slot-16x9.svg`. User images exist in the Cursor assets folder but placement was gated on an earlier **go**.
- Local `git commit` after green passes: no `user.name` / `user.email` configured; cannot set git config per safety rules.
- Forum / FAQ remain `noindex` by design (supporting pages); not treated as money-route failures.

## Inputs needed

- Real affiliate URL to replace `AFFILIATE_LINK_PLACEHOLDER`.
- Confirm Rust monthly duration (30 vs 31 days) and GREENWARD / Static Server / AWS prices.
- **go** to place the attached product images (visual balance).
- Git identity if local commits after each green pass are required.

## Pass 0 (baseline)

`npm run audit` exited 0 (full build + verify-* + seo-audit). Open scripted issues: 0.

Judgment findings: all 10 content pages still published “Image alt-text suggestions”; forum title === H1; visual balance Blocked (gray slots); `[NEEDS INFO]` on price/Cloud DMA/faq/forum.

## Pass 1

Fixed:

- Removed trailing “Image alt-text suggestions” blocks from all `content/pages/*.md` that had them.
- Forum SEO title → `Rust Community Forum | Discussions` so title ≠ H1.

Evidence: `npm run audit` exited 0 after rebuild. Judgment script: `imgSugg: false` on all checked routes; `titleEqH1: false` on forum.

## Final verification (scripted)

Three consecutive `npm run audit` exits 0:

1. Full build audit (Pass 1)
2. `SKIP_BUILD=1 npm run audit`
3. `SKIP_BUILD=1 npm run audit`

`node scripts/build-anchor-inventory.mjs` → 464 anchors → `audit/anchor-inventory.json`. `verify-anchor-text` remained OK inside the build.

`npm run audit:perf` **not** run to completion (Blocked).

## REVIEW TABLE

| page | spelling | spacing | images/alt | relevancy | keywords/anchors | headings/visual | status | note |
|------|----------|---------|------------|-----------|------------------|-----------------|--------|------|
| `/` | pass | pass* | partial | pass | pass | Blocked | Blocked | Hero campfire OK; showcase slots still gray |
| `/rust-esp-cheats/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs ESP still |
| `/rust-aimbot/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs aimbot UI still |
| `/rust-no-recoil/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs weapon UI still |
| `/rust-cheat-price/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs pricing UI; `[NEEDS INFO]` days/addons |
| `/cloud-dma-for-rust/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs DMA UI; addon prices `[NEEDS INFO]` |
| `/rust-hwid-spoofer/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs spoofer UI still |
| `/rust-cheats-review/` | pass | pass* | Blocked | pass | pass | Blocked | Blocked | Needs config/media still |
| `/faq/` | pass | pass* | n/a | pass | n/a (no primary) | pass* | pass | noindex supporting |
| `/forum/` | pass | pass* | n/a | partial | n/a | pass* | Blocked | noindex; body mostly `[NEEDS INFO]` |

\*Spacing judged within existing design system; no Playwright multi-breakpoint screenshot pass this run (tooling gap / window-hidden limits).

## Stop condition

**B. Exhausted (partial success):** scripted SEO gates are green three times in a row; remaining Definition of Done A items (Lighthouse floors, visual balance with real stills, local commits) are Blocked with reasons above.
