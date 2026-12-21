# Phase 02 — Homepage simplification

Completed locally on 21 December 2026. Ready for review; not pushed or deployed.

## Scope and rollback

This implementation follows the latest six-phase plan in **Website Analysis and Improvement**: Hero → Featured Book → Start Here → Selected Books → Verified Reader Proof → Journal → Reader Circle → Footer. The earlier detailed plan supplied supporting requirements and viewport sizes; its additional homepage sections do not override this later sequence.

- Baseline commit: `883f994d18a9803ada5ada5883e04d8a10fee9ff`, matching remote main and the successful Phase 01 production deployment.
- Annotated rollback tag: `Phase-02`.
- Rollback branch: `rollback/phase-02`.
- Implementation branch: `phase-02-homepage`.
- [Checkpoint details](checkpoints/phase-02.md).
- Local preview: http://127.0.0.1:4176/ (while the preview process is running).

The checkpoint and implementation remain local. No database rows, release dates, retailer links, dependencies, or production settings were changed. The original Phase 01 Book-table backup and checkpoint remain intact.

## Changes

| Area | Result |
|---|---|
| Hero | One visible headline, concise author context, Explore the Books and Start Here buttons, and a quieter Reader Circle link. |
| Featured book | One cover, title, tagline, existing synopsis excerpt, Explore the Book, and English/Hindi edition links. A sample link appears only when its stored URL passes the existing URL-validity helper. Removed homepage sales decoration and countdown. |
| Start Here | Moved directly after the featured book. Four existing reading-mood links open the corresponding catalogue filters. |
| Selected books | Four distinct published books in a static responsive grid. The latest published book appears first, followed by the established About-page selection where eligible, with date-ordered published fallbacks. |
| Release consistency | Phase 01's shared release-date rules continue to determine latest/published status. Current data shows **Bhagavad Gita and Me — 20 November 2026** as Latest Release and **Shadow Code** as the separate featured book. |
| Reader proof | Three distinct, attributed quotes from the existing author-verified, featured testimonial query. Empty or unattributed quotes are excluded. No carousel or hidden clones. These are existing database verification flags, not a new independent verification of retailer reviews. |
| Journal | Three existing posts with one Read the Journal link. |
| Reader Circle | One homepage form, preserving consent, optional reading preference, and the existing signup endpoint/source. The footer links to the dedicated Reader Circle page. Other pages retain their existing footer form. |
| Removed repetition | Removed the full catalogue carousel, separate latest-release block, review carousel, press strip, homepage News/About/WriteTogetherHub/Jyotish blocks, and final repeated CTA. Their dedicated destinations remain linked through navigation/footer. |

The established typography, colors, book artwork, and component styles are retained. The selected-book grid stacks on narrow screens, uses two columns at tablet widths and four on desktop. Full book information and purchase links remain on book detail pages.

## Measured before and after

Measurements compare the Phase 01 baseline build with the final Phase 02 build in the same local Chromium capture process. Page height includes the footer. Main-content element/link counts exclude the header and footer.

| Viewport width | Before height | After height | Shorter |
|---:|---:|---:|---:|
| 320 px | 12,206 px | 8,919 px | 26.9% |
| 375 px | 11,619 px | 8,400 px | 27.7% |
| 390 px | 11,454 px | 8,305 px | 27.5% |
| 430 px | 11,252 px | 8,139 px | 27.7% |
| 768 px | 8,312 px | 5,624 px | 32.3% |
| 1024 px | 7,843 px | 4,914 px | 37.3% |
| 1440 px | 7,778 px | 4,824 px | 38.0% |
| 1920 px | 7,778 px | 4,824 px | 38.0% |

Across all eight widths:

- Main-content elements: **840 → 190** (77.4% fewer).
- Main-content links: **136 → 31** (77.2% fewer).
- Hidden carousel clones: **23 → 0**.
- Signup forms: **2 → 1**.
- One H1, no horizontal page overflow, and book covers within the viewport.

The build's main JavaScript entry chunk decreased from **105.06 kB to 67.44 kB**, or 35.8%; gzip decreased from **31.65 kB to 20.55 kB**, or 35.1%. These are entry-chunk sizes, not total download size, Lighthouse scores, or field Core Web Vitals. No production performance improvement is claimed before deployment and measurement.

Visual evidence, stored alongside this checkout:

- [Desktop before](../../phase-02-evidence/before/home-1440.png) / [desktop after](../../phase-02-evidence/after/home-1440.png).
- [Mobile before](../../phase-02-evidence/before/home-390.png) / [mobile after](../../phase-02-evidence/after/home-390.png).
- [Before metrics](../../phase-02-evidence/before/metrics.json) / [after metrics](../../phase-02-evidence/after/metrics.json).

## Validation

| Check | Result |
|---|---|
| Typecheck and lint | Passed after the final behavior change. |
| Unit tests | **52 passed**, including five new selection/review tests and the existing release-status tests. |
| Full browser suite | Initial run: **220 passed, 1 failed**. The failure exposed an unreliable footer fragment jump while asynchronous homepage content loaded. |
| Browser rerun after correction | Footer now opens the dedicated Reader Circle page. All **120 tests** in the homepage and smoke suites passed, including the formerly failing test, eight viewport checks, reading paths, signup validation and mocked signup submission. The 101 other cases had passed in the full run. This is not a claim of a second full 221-test run. |
| Final production build | Passed; **40 routes** prerendered. |
| Production-build browser tests | **12 passed**, including mobile navigation, application startup, and the existing layout-shift checks. |
| Content validator | 15 books and 3 posts; **0 failures, 6 warnings**. |
| Link validator | 40 pages; **0 failures, 0 warnings**. |
| Build SEO validator | 40 pages; **0 failures, 14 warnings**. |
| Visual review | Desktop and mobile captures reviewed; all eight widths measured without horizontal overflow. |
| Whitespace check | Passed. |

The new browser tests assert section order, distinct selected books/quotes, latest-versus-featured separation, one signup form, no carousel clones, three journal posts, retained destination links, keyboard navigation, and the existing newsletter request contract. Newsletter requests are intercepted; no real subscriptions were created. Book fixtures and a fixed date make release-selection assertions reproducible. Review and journal checks still use the existing read-only data sources.

Detailed local test logs are under `reports/phase02-*.log` (ignored test artifacts, not committed source). A transient screenshot network-idle timeout succeeded on retry; a separate diagnostic confirmed successful application startup and no outstanding requests.

## Remaining baseline issues and release state

The six existing content warnings and fourteen SEO title/description-length warnings remain. The previously recorded sixteen dependency advisories (two critical, four high, ten moderate) were not re-audited or addressed; this phase changes no packages. The Phase 01 stored-status discrepancy for English Zero Account remains a data-maintenance item; displayed status continues to follow Release date. Historical news/date cleanup and database punctuation updates remain outside this homepage-only change.

No Phase 02 push or deployment has occurred. Production continues to serve the Phase 01 baseline. Review the local preview and this report before authorizing publication.
