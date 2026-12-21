# Phase 01 — Publication recheck

**Later revalidation:** the live निर्दोष गैंगस्टर date changed to **2 November 2025** after this recheck. The [full revalidation report](phase-01-revalidation-report.md) records the latest data and all rerun tests. The table below preserves the earlier observation.

Checked the live `public.authorgaurav_books` table on 21 December 2026 at approximately 13:48 UTC. Read-only database query and `npm run validate:release-status` agree: all 15 books now have valid release dates. The six missing-date issues from the original audit are resolved.

## Newly recorded dates

| Book | Release date | Calculated status |
|---|---|---|
| Offbeat Love | 21 November 2025 | Published |
| अनूठा प्यार | 26 December 2025 | Published |
| A Journey of Grace | 18 March 2026 | Published |
| निर्दोष गैंगस्टर | 2 November 2026 | Published |
| Operation Reyes | 22 March 2027 | Coming Soon |
| The Letter They Buried | 24 April 2027 | Coming Soon |

## Current result

- Release dates classify 13 books as published and 2 as upcoming as of 21 December 2026. These classifications do not independently confirm retailer availability.
- Latest release: **Bhagavad Gita and Me**, English, **20 November 2026**.
- Featured marketing book: **Shadow Code**, English. Featuring it does not make it the latest publication.
- Next scheduled release: **Operation Reyes**, **22 March 2027**.
- Remaining release-audit issue: English **Zero Account** has release date **12 November 2026**, but its stored status remains `upcoming`; the date-based status is `published`.
- The release validator exits with code 1 for that single mismatch. It no longer reports missing dates.

The machine-readable recheck is in `reports/phase-01-book-audit.json`. No application code changed during this recheck, so the full code/build/browser test suite was not repeated. The original report's test results remain historical results for the implementation and original snapshot.

The original 15-row backup, `Phase-01` tag and `rollback/phase-01` branch are preserved. No live database writes, push or deployment occurred. This recheck supersedes the original report's missing-date counts and chronology limitation; it does not clear unrelated pending corrections or dependency findings.
