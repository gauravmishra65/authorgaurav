# Phases 04–06 — implementation and release review

22 December 2026. **Phases 04–06 are deployed**, application commit `45605996f87f115f75e57c7fe81ea977f6e57cd4`; [GitHub Pages run 155 succeeded](https://github.com/gauravmishra65/authorgaurav/actions/runs/51060248730). The owner also approved a real email test and corrected Zero Account English's release date to 15 January 2027. Final verification and pending operational items are recorded in the [release report](phase-04-06-release-report.md). The rollback production baseline is Phase 03, `4c7776217512b0417f823b941f69a60a91a2c2b8`.

## Delivered

| Phase | Result | Detail |
|---|---|---|
| 04 | Reader Circle confirmations, central sample links, truthful delivery copy, press downloads | [Reader Circle and media report](phase-04-reader-circle-media-report.md) |
| 05 | Article metadata, concise search descriptions, noindex confirmation route, safer IndexNow submission, editorial drafts and search setup | [Journal and search report](phase-05-journal-search-report.md) |
| 06 | Campaign attribution, book-specific retailer events, responsive/accessibility/performance review, compatible dependency updates and campaign drafts | This report and [campaign preparation](phase-06-marketing-readiness.md) |

Campaign labels survive navigation in the current browser tab. The event logger retains only approved-format UTM labels and the referring origin, excluding click IDs and full referring URLs. Retailer events include the book, retailer and destination hostname. Goodreads reviews no longer produce purchase-intent events. A retailer click is not a sale; a saved signup is not proof of email delivery. Optional analytics-provider errors cannot interrupt a reader's action.

Two original evergreen articles, a site update and a newsletter are ready for author review. They remain unpublished: see the [publication queue](journal-publication-queue-2027.md), [financial-thriller draft](journal-drafts/financial-thriller-human-story.md) and [friendship draft](journal-drafts/friendship-when-life-gets-busy.md). No ads, spending, newsletter sends or publication automation were activated.

## Rollback and data

| Checkpoint | Baseline | Local references |
|---|---|---|
| Phase 04 | Phase 03 `4c77762` | `Phase-04`, `rollback/phase-04` |
| Phase 05 | Phase 04 `55c2419` | `Phase-05`, `rollback/phase-05` |
| Phase 06 | Phase 05 `14620dd` | `Phase-06`, `rollback/phase-06` |

The rollback references were verified and pushed with the approved release. The [public content backup](../backups/phase-04-public-content-before.json) contains 15 Book rows and three Journal rows, without subscriber data. A subsequent owner-approved correction changed only Zero Account English's release date; both editions were backed up separately first. Rollback of code does not undo database edits or search-engine submission receipts.

## Verification

| Check | Result |
|---|---|
| Clean install from updated lockfile | Passed; 0 reported dependency vulnerabilities |
| Typecheck and lint | Passed |
| Unit tests | 66 passed |
| Browser regression coverage | All 271 passed in the final GitHub release run |
| Production-build interaction/loading tests | 15 passed |
| Accessibility scan | 30 routes; 0 critical, serious, moderate or minor axe findings |
| Build/prerender | Passed; 40 public routes |
| Built links | 40 pages; 0 failures, 0 warnings |
| Built search metadata | 40 pages; 0 failures, 0 warnings |
| Public content validator | 15 books, 3 articles; 0 failures, 6 warnings |
| Live production SEO after deployment | 40 pages; 0 failures, 0 warnings; the earlier baseline had 14 warnings |
| Live release-status audit | Initially found one mismatch; after the owner's date correction, all 15 books pass with 0 issues |

The first full browser run passed 255 tests and failed 16 old exact-title expectations after the intentional Phase 05 shortening. The test now uses explicit revised editorial titles, independently of the implementation helper. All 41 release-status regression tests then passed, covering all 16 earlier failures. The tests for future releases, schema dates, punctuation and purchase availability remain intact. No failed application behavior was waived.

The initial content-validator attempt lacked network permission; it was rerun successfully with network access. Test signups and conversion journeys use intercepted requests rather than creating subscribers or purchases. Browser tests establish event payloads and behavior, not production analytics reporting or email-provider delivery.

Compatible lockfile updates resolved the 17 advisories reported by the first clean install, without a forced major-version upgrade. A subsequent clean install reported zero vulnerabilities. npm still emits the existing ESLint-version support warning and an esbuild install-script notice; the resulting build and checks passed.

## Performance and visual review

Lighthouse 13.9.1 measured the local production build at `http://127.0.0.1:4178/`, using the installed Chromium headless browser and Lighthouse's mobile/desktop presets. Each row is one lab run. These are local-build measurements, not measured production network performance or field Core Web Vitals.

| Page | Device preset | Performance | Accessibility | SEO | LCP | CLS | Total blocking time |
|---|---|---:|---:|---:|---:|---:|---:|
| Home | Mobile | 99 | 100 | 100 | 0.899 s | 0.0006 | 95.5 ms |
| Shadow Code | Mobile | 97 | 100 | 100 | 1.820 s | 0.0495 | 190.2 ms |
| Reader Circle | Mobile | 100 | 100 | 100 | 0.762 s | 0.0003 | 20.5 ms |
| Media | Mobile | 99 | 100 | 100 | 0.768 s | 0.0002 | 123.1 ms |
| Journal | Mobile | 97 | 100 | 100 | 2.413 s | 0.0010 | 89.4 ms |
| Hindi article | Mobile | 97 | 100 | 100 | 0.758 s | 0.0008 | 181.0 ms |
| Home | Desktop | 100 | 100 | 100 | 0.262 s | 0.0006 | 0 ms |
| Reader Circle | Desktop | 100 | 100 | 100 | 0.214 s | 0.0008 | 0 ms |

All measured rows meet the requested lab score, LCP and CLS targets. **INP is not established by these results**; total blocking time is not INP. Google Search Console currently has insufficient field Core Web Vitals data. Production field targets remain LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 at the 75th percentile, following [Web Vitals guidance](https://web.dev/articles/vitals). Lighthouse methodology: [Chrome documentation](https://developer.chrome.com/docs/lighthouse/overview).

The responsive suite checks Reader Circle, Media, Journal and the Hindi article at 320, 375, 390, 430, 768, 1024, 1440 and 1920 pixels, with one main heading and no horizontal overflow. Before/after screenshots were inspected at 390 and 1440 pixels for Reader Circle, welcome, Media and Journal. Button wrapping, readable text, press downloads, spacing and navigation are intact. Capture timing was corrected to wait for the welcome route rather than the local preview's temporary homepage fallback.

Evidence: [Lighthouse results](../../phase-04-06-evidence/lighthouse/summary.json), [mobile welcome](../../phase-04-06-evidence/after/welcome-390-top.png), [mobile media](../../phase-04-06-evidence/after/media-390-top.png), [desktop Journal](../../phase-04-06-evidence/after/journal-1440-top.png). Full HTML/JSON Lighthouse reports and before/after screenshots remain in the adjacent evidence directory; transient logs are excluded from Git.

## Search setup completed

- Google Domain property `authorgaurav.com` was already accessible after the owner's sign-in. The correct sitemap was submitted and shows **Success, 40 discovered pages**.
- `/start-here/` is indexed and uses HTTPS. A recrawl request was accepted.
- Bing's sitemap recheck after the owner's sign-in on 22 December 2026 shows **Success: 40 URLs discovered, 0 errors and 0 warnings**. Five live URLs were submitted and verified in the submission list: Home, Books, Start Here, Shadow Code and Where to Buy.
- IndexNow verified the deployed key and returned HTTP 200 for those same five URLs. Receipt does not guarantee indexing or ranking.
- A mistaken Google sitemap submission named `sitemap.xmlau` remains separate from the successful sitemap. Removal approval was requested and has not been received; no website pages are affected.

## Remaining items and release decision

1. **Book-record mismatch resolved:** The owner supplied **15 January 2027** for Zero Account English. Its central release date was corrected from 12 November 2026, while `status=upcoming` remains correct. The date-derived public label is Coming Soon. The Hindi edition was verified unchanged. The release audit now has 0 issues. Latest release remains **Bhagavad Gita and Me** and the featured marketing book remains **Shadow Code**.
2. Six content warnings remain: one duplicate Paperback/Amazon destination for The Friend You Keep (already consolidated in the interface); three missing stored SEO-field sets (safe descriptions/titles are generated); two duplicate bookstore captions requiring author knowledge of branch names. These are not broken internal links.
3. The owner authorized a real signup/delivery test. The endpoint returned HTTP 200, `status=duplicate`, `providerStatus=skipped`: the address was already registered and the configured function has no Brevo API key. Email delivery and unsubscribe verification require connecting the owner's email service first. No sample was invented for an interest without one; the supplied Offbeat Love sample remains externally unverified by the web-fetch service. Print-resolution assets require author-supplied files.
4. Author review/publication remains necessary for the new Journal and newsletter drafts. Advertising still needs account/billing, budget and platform conversion setup before any activation.
5. **Push and deployment completed with explicit owner approval.** The release report records the successful workflow, 14 passing live browser checks, correct static release metadata and eight accepted IndexNow submissions. Production field INP still requires real-user data.

The local implementation and review are complete with the specific operational exceptions above. Do not claim verified email delivery, field INP, guaranteed indexing or live campaigns.
