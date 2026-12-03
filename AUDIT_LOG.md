# Audit log

## Decisions

- Anchor regions: `header` is the site header, `footer` is the site footer, `breadcrumb` is `nav[aria-label="Breadcrumb"]`, `toc` is an in-page table of contents when present, and `body` is every other link inside `main`. Detection uses those landmarks in the built HTML.
- Affiliate bridges: `/go/main-product/`, `/go/cloud-dma/`, and `/go/hwid-spoofer/` are the only internal links allowed to be redirect bridges. They stay out of the sitemap. Visible buy buttons keep `AFFILIATE_LINK_PLACEHOLDER` until a real URL is supplied.
- Site URL stays `https://example.com` because that is the current canonical host. Do not flip it back to the brand domain during this audit.
- Supplied page sentences stay. Only href targets, metadata, and keyword records change when a check requires it.

## Blocked

- Lighthouse median-of-3 on every template cannot finish inside the 20-minute stop. It is not treated as a pass.

## Inputs needed

- Real affiliate URL to replace `AFFILIATE_LINK_PLACEHOLDER`.
- Product screenshots that match the named features. Gray slots stay until those files exist.

## Pass 0

`SKIP_BUILD=1 npm run audit` failed. Open issues: 4 link, 3 technical, 1 hygiene, 23 spelling, 14 keyword. Score: 45 open issues.

## Pass 1

`npm run audit` exited 0 after a full build. Open issues: 0. Score increased from 45 to 0.

Fixed: keyword map for the six canonical pages, internal feature links now go to `/features/` and `/aim/`, About is indexable with a longer title and description, Cloud DMA and system-requirements descriptions meet the length floor, `/faq/` and `/forum/` are no longer treated as redirects, US spelling `license`, dictionary words Zadeyo, aimbot, and playtests, and the terms title no longer says placeholder.

Decision: the homepage guide cards for ESP, aimbot, pricing, and Cloud DMA no longer repeat those links, because the article already links each of those pages once. The review card still links to `/review/`.

## Blocked

- Lighthouse median-of-3 was not started. A full mobile and desktop run would pass the 20-minute stop and leave the perf pass incomplete.
- Real affiliate URL is still `AFFILIATE_LINK_PLACEHOLDER`.
- Real product screenshots are still the gray slots.
