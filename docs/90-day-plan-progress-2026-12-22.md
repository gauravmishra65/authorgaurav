# 90-day improvement plan: implementation progress

Updated 23 December 2026. Status: **main-site batch deployed and verified; full 90-day plan remains in progress**.

## Work in this batch

- Shorter homepage opening, with a legible author name in the header and a featured cover, hook and book link in the initial mobile viewport.
- Mobile catalogue filters collapse behind a keyboard-accessible Filters button. Active interest/language and the result count remain visible. URL filters, refresh and Back navigation remain supported. Existing display-order numbers are preserved.
- Book-page cover aligns with its title on desktop. The purchase panel shows one supplied retailer first; additional choices expand on demand.
- India and Singapore have equally visible storefront choices on book pages and Where to Buy. The latter keeps the edition and storefront in its URL. Unknown storefronts stay under All retailers. A storefront is not a promise of stock, format or delivery.
- Media has direct section links for biography, photos/covers, bookstore appearances and enquiries. The empty interviews placeholder is removed.
- Separate Zero Account microsite checkout: old November page text and September metadata were corrected locally to the earlier approved 15 January 2027 date. **Hold this correction pending the date confirmation below.** Removed unused error-handler arguments and an obsolete lint suppression so its existing checks pass.

Main-site baseline: commit 612494e on phase-04-06-reader-growth. Microsite baseline: commit 84c9116 in the separate Zero-account repository. No database writes, renumbering, purchases, outreach, newsletter sends or deployments were made.

## Two unresolved inputs

1. **English release date:** fresh public Book-table data now says **30 January 2027**, different from the earlier owner instruction of **15 January 2027**. The main site correctly follows that table. The owner has been asked which date the microsite should use. The database was left unchanged. Do not deploy the microsite's pending 15 January change until this is resolved.
2. **Reader Circle email:** the last live test returned providerStatus=skipped. The owner has been asked whether they have Brevo, need setup, or use another service. A working welcome message, promised resource and unsubscribe still need a real delivery test after the provider is connected securely.

The previous exact-date smoke test failed because live book data changed. Its replacement verifies the displayed date against the actual Book response and still checks the future status, metadata label and absence of a purchase claim. This preserves the single-source requirement without overwriting an author's data change.

## Validation

- Main-site typecheck and lint: passed.
- Unit tests: 80 passed, including exact storefront identification and misleading/unknown URL cases.
- Final combined browser run: **284 passed**, including accessibility, contrast, release consistency and all seven new discovery cases (first-screen reachability, mobile filters, keyboard purchase expansion, storefront persistence, Media jumps). The initial run found one old hardcoded date expectation; after making it follow the Book response, the entire suite passed.
- Production rendering: 15 tests passed.
- Production build: 42 public pages generated. Link and built SEO validators: zero failures, zero warnings.
- Current public content: 15 books and five posts; zero failures and the six previously recorded warnings. Release audit: zero issues; latest publication remains Bhagavad Gita and Me, featured book remains Shadow Code.
- Responsive screenshots: Home, Books, Shadow Code and Media at 375, 768, 1280 and 1920 pixels; no horizontal overflow. The homepage featured cover begins at y=462 and its action at y=649 in the 375 × 812 viewport. At 768 pixels, the action begins at y=749.
- Microsite typecheck, lint and build: passed. Its existing locked dependency audit reports 23 advisories; dependencies were not upgraded in this date-only work. Local signup configuration was not supplied and delivery was not tested.

Screenshots and observations are in the adjacent growth-discovery-2026-12-22 output folder. These are local checks, not post-deployment verification, human usability sessions or field Core Web Vitals measurements.

## Measurement baseline

Read-only first-party event totals for **23 November–20 December 2026 UTC** (28 days), ending before this week's implementation checks:

| Event | Recorded count |
|---|---:|
| Book view | 189 |
| Start Here view | 29 |
| Reader Circle view | 21 |
| Homepage action | 12 |
| Book explore | 9 |
| Retailer click | 4 |
| Amazon click | 4 |
| Contact submission | 2 |
| Media-kit download | 2 |
| Sample download | 0 recorded |
| Newsletter signup | 0 recorded |

Amazon clicks overlap retailer clicks and must not be added as separate purchases. These are raw event counts, not unique readers, sales or verified human conversions; owner/QA activity cannot be reliably separated. The current event schema has no country dimension. Use Search Console's India/Singapore split for search traffic and campaign attribution for marketing comparisons. Zero recorded events do not prove nobody subscribed or downloaded by other routes.

The earlier Search Console baseline remains 35 clicks, about 2.08k impressions, 1.7% CTR and average position 10.9 for 21 September–20 December 2026; India 29 clicks/1,469 impressions, Singapore 0 clicks/8 impressions. These are different windows and cannot be divided into one conversion rate.

## Remaining plan

| Window | Status | Still required |
|---|---|---|
| First week | Partly complete | Confirm and publish consistent microsite date; connect and prove email delivery. Catalogue/Media/link/Journal changes from the preceding batch are already live. |
| Weeks 2–4 | Website implementation deployed and verified | Short real-reader usability sessions remain. Baseline counts are recorded above. |
| Weeks 5–8 | Pending | Four substantive author-reviewed pieces, more genuine samples, balanced India/Singapore outreach and recorded responses/referrals. Two earlier Journal articles are already published; no new article or outreach was sent in this batch. |
| Weeks 9–12 | Pending measurement period | Compare country/query/landing-page results and reader actions; record what remains inconclusive. |

No recurring monitor, paid campaign or promise of rankings has been created. The 90-day plan cannot yet be marked complete.


## Requested homepage additions — 23 December 2026

Added a right-to-left moving cover collage after the featured section. All 15 books follow the existing Display order values through the same sorting helper as Books. Covers are 80 × 120px on phones and 104 × 156px on larger screens, with a lightly staggered arrangement matching the cream, navy and gold page styling. The shelf pauses on hover or focus and offers pause/play, arrow buttons, swipe and keyboard navigation. Reduced-motion preferences disable automatic movement and hide visual loop copies; copied covers never duplicate keyboard links.

Added Bhagavad Gita and Me alongside Shadow Code in the featured section, using its existing Book data and Devotional label. The two compact features sit side by side on desktop and stack on mobile. Neither database featured flags nor release-date logic changed.

Validation: typecheck and lint passed; 80 unit tests, 81 relevant browser tests (including 60 accessibility/contrast checks and four new collage cases) and 15 production-loading tests passed. Build generated 42 pages. Final link and built-SEO checks passed after generation completed; an earlier check against the still-building output was discarded. Visual checks at 375, 768, 1440 and 1920px found no horizontal overflow. Evidence is in the adjacent book-collage-2026-12-23 output folder. Changes remain local and are not pushed or deployed.


## Release approved — 23 December 2026

The owner approved pushing and deploying the main-site improvements, the moving book collage, both featured books and the new Bhagavad Gita announcement. The announcement links to Bhagavad Gita and Me. The separate Zero Account microsite correction remains excluded pending date confirmation. Email-service setup also remains pending. Deployment and live validation completed successfully, as recorded below.


## Deployment verified — 23 December 2026

Application commit **0cc426bca4718180e44145a29c92f132c0b5ea63** was pushed to phase-04-06-reader-growth and fast-forwarded to main. [GitHub Pages run 158](https://github.com/gauravmishra65/authorgaurav/actions/runs/51116168244) completed successfully. This record supersedes the earlier local-only status.

GitHub checks: clean install, typecheck, lint, **80 unit tests**, **288 browser tests**, content validation (zero failures, six existing warnings), a **42-page build**, link and built-SEO validation (zero failures/warnings), and **15 production-loading tests** all passed.

Eight live page/viewport checks passed at 375px and 1440px: the Bhagavad Gita announcement links to the correct book, Shadow Code and Bhagavad Gita and Me are both featured, all 15 collage covers match the live stored display order, right-to-left motion and pause work, the mobile catalogue filters work, the Singapore storefront/selected edition persist in the purchase URL, and Media retains ten bookstore photographs with working anchor navigation. No browser page errors were recorded. The interaction checks wait for the static-to-interactive page swap before exercising controls.

Production SEO validation passed on all 42 public pages with **zero failures and warnings**. IndexNow accepted all 42 updated URLs with HTTP 200; this confirms receipt rather than indexing. Live evidence is in the adjacent book-discovery-live-2026-12-23 output folder.

The separate Zero Account microsite was not pushed or deployed. Its date confirmation, email-service setup, author-reviewed content/outreach and later performance measurement remain pending. No book rows or display-order numbers were changed.
