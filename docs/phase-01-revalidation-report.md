# Phase 01 — Revalidation and test report

Completed 21 December 2026, approximately 13:56 UTC. Tested commit: `a076691c6a0b50ed9a0456aa6e2054fd69952034` on `phase-01-release-status`.

**Application tests and build checks pass. Release acceptance remains blocked by one live Book-table status mismatch and the existing dependency advisories.** This run tested the pushed Phase 01 code locally with current live data; it did not deploy or change the live database.

## Results

| Check | Result |
|---|---|
| Typecheck | Passed |
| Lint | Passed |
| Unit tests | 47 passed across 4 files |
| Browser tests | 211 passed; no failed or flaky tests reported |
| Production build | Passed; 40 routes prerendered |
| Browser tests against the production build | 12 passed |
| Current-data consistency in built pages | All 15 book pages passed; home and media identify the same latest release |
| Content validator | 15 books and 3 posts; 0 failures, 6 warnings |
| Link validator | 40 pages; 0 failures, 0 warnings |
| Built-page SEO validator | 40 pages; 0 failures, 14 warnings |
| Live release-status validator | Exit 1: one stored-status mismatch; no missing or invalid dates |
| Dependency audit | Exit 1: 16 advisories — 2 critical, 4 high, 10 moderate |

The additional current-data check compared the fresh live audit with each built book page's heading, publication-status field, and structured publication date. It also checked future-release SEO titles, placeholder links, unsupported stock claims, corrected Hindi Zero Account punctuation, and latest-release agreement between home and media. Existing regression tests retain the immutable original snapshot to cover missing-date behavior and intentionally contradictory legacy statuses.

## Current publication facts

All 15 records have valid dates: 13 derive as published and 2 as upcoming on the date of this run. These are publication classifications, not independent confirmations of retailer stock.

- Latest release: **Bhagavad Gita and Me**, English, **20 November 2026**.
- Featured marketing book: **Shadow Code**, English.
- Upcoming: **Operation Reyes**, **22 March 2027**; **The Letter They Buried**, **24 April 2027**.
- **निर्दोष गैंगस्टर** now has **2 November 2025** in the live table. This supersedes the 2 November 2026 value observed in the earlier publication recheck. The fresh build and structured data both reflect 2025.
- English **Zero Account** still stores `upcoming`, despite its **12 November 2026** release date. The date-based implementation correctly renders **Published**; the strict database consistency audit still fails for that stored mismatch.

The six content warnings cover duplicate retailer destinations, missing SEO fields and bookstore branch distinctions. The existing content validator still classifies its SEO-field warnings using stored status, so its passing result does not clear the separate Zero Account mismatch. The 14 built-page SEO warnings concern title/description lengths. The dependency audit findings match the previous run; no package versions were changed.

## Evidence and scope

Fresh logs are stored under `reports/revalidate-*.log`; dependency detail is in `reports/revalidate-npm-audit.json`. Current publication data and built-page evidence are in `reports/phase-01-book-audit.json` and `reports/revalidate-live-build.json`. Content/link validators also write their usual JSON and Markdown reports. These generated reports remain ignored by Git.

The build regenerated the same sitemap URLs in a different database-return order; that generated source-file change was discarded after validation. No application source, dependencies, rollback tag, rollback branch or original backup was changed. This report and report cross-references are the only intended tracked-file changes from this run. No new push or deployment occurred. This is validation of the Phase 01 branch, not an assertion that current production already includes it. The historical database-correction SQL was not executed.
