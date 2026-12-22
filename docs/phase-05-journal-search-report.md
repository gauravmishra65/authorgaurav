# Phase 05 — Journal and search distribution

22 December 2026. Uses the agreed six-phase plan. Phase 05 baseline: Phase 04 commit `55c2419`.

## Website changes

- Journal structured data now uses the original ISO publication timestamp, rather than a formatted display date. Article pages emit `og:type=article`, a canonical main-entity URL and a machine-readable visible date. The existing Hindi article declares its content language.
- Absolute social image URLs are resolved correctly instead of receiving a second site prefix.
- The Reader Circle confirmation route is explicitly noindex; navigation back to a public page restores index/follow. It remains excluded from the sitemap.
- Shortened overly long page titles and improved short descriptions using existing page content. Book metadata preserves concise approved titles, separates availability labels, and uses the existing synopsis when a description is too short. Excerpts end at a word boundary. Original Book-table values are untouched.
- IndexNow supports a dry run, deduplicates canonical URLs, rejects other origins/query URLs/admin/confirmation paths, and verifies the deployed key file before submitting.

## Search setup completed in the owner's signed-in browser

The owner initially believed neither console was set up. Inspection found an existing accessible Google Domain property for `authorgaurav.com`, with 34 indexed and 32 non-indexed URLs in its historical overview. Those counts can include alternate/historical URLs and are not a one-to-one comparison with today's 40-route sitemap.

| Action | Verified result |
|---|---|
| Google sitemap: https://authorgaurav.com/sitemap.xml | Success; last read 22 December 2026; 40 discovered pages |
| Google URL inspection: /start-here/ | URL is on Google; page indexed; HTTPS |
| Google recrawl request: /start-here/ | Indexing requested; added to priority crawl queue |
| Bing property | Accessible for https://authorgaurav.com/ following the owner's sign-in |
| Bing sitemap submission | Success on recheck after sign-in, 22 December 2026; 40 URLs discovered; 0 errors and 0 warnings |
| Bing manual URL submissions | Five accepted: /, /books/, /start-here/, /books/the-shadow-code/, /where-to-buy/ |
| IndexNow | Deployed key verified; same five already-published changed URLs accepted, HTTP 200 |

An invalid `sitemap.xmlau` entry was also created during the interactive setup. It is separate from the successful correct sitemap and has no discovered pages. Removal was requested from the owner and remains pending unless recorded in the final handover. No DNS or account permission changes were made by the agent. No unpublished Phase 04–06 URLs or drafts were submitted.

Search-engine receipt does not guarantee indexing, rank or timing. Google's current overview has no field Core Web Vitals data. [Google verification guidance](https://support.google.com/webmasters/answer/9008080) and [IndexNow's response semantics](https://www.indexnow.org/documentation) are the primary references.

## Editorial deliverables

Two substantial original drafts are in `docs/journal-drafts/`: financial-thriller-human-story and friendship-when-life-gets-busy. They use existing book destinations and do not invent personal author experiences. `docs/journal-publication-queue-2027.md` contains a January–June queue, a factual site update and a complete newsletter draft. Actual publication dates will be assigned only when published. The cadence is two evergreen articles, one update and one newsletter per month; this is an editorial plan, not an unattended automation.

Update, 22 December 2026: after a plain-language revision, the owner approved publication of both articles. See the [Journal publication report](journal-publication-2026-12-22.md). The three previously published Journal rows were backed up and left unchanged. Real email delivery remains pending. No newsletter was sent and no ads were launched.

## Validation

Typecheck and lint passed. All 63 existing unit tests passed, including the updated concise title expectation. Three new browser tests passed for Article dates/canonical URLs, noindex reset and absolute social images. The final build/SEO/a11y/performance checks are recorded in Phase 06.
