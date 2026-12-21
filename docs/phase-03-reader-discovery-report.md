# Phase 03 — Reader discovery and book conversion

Implemented locally on 22 December 2026 (Asia/Singapore), using the latest six-phase plan from **Website Analysis and Improvement**. This phase covers Start Here, Books, book detail pages and Where to Buy. The older twelve-phase documents are historical supporting detail, not separate current phases.

## Baseline and rollback

- Working branch: `phase-03-reader-discovery`.
- Baseline: Phase 02 commit `0a2d77b9abf4d11c84dd2393ea50e1203b74b41a`.
- Annotated checkpoint: `Phase-03`; safety branch: `rollback/phase-03`.
- [Checkpoint record](checkpoints/phase-03.md).
- Phase 02 was already pushed to its own branch. Fetched remote main remained at `883f994d18a9803ada5ada5883e04d8a10fee9ff`.
- No Phase 03 push, deployment, database content mutation or dependency change was performed.

## Implemented reader journey

### Start Here

The page now presents exactly four paths: Suspense & Mystery, Love & Relationships, Faith & Reflection, and Life & Personal Growth. Each has a real book recommendation and a link to its broader collection. Friendship and career titles remain discoverable under Life & Growth.

The headline is “Where should you start?” with the approved mood-based supporting copy. Existing published recommendations are preferred; if the preferred title is future-dated, another published book in the same group is used. If no published option exists, the actual status is shown and the link invites exploration without promising availability. No login or quiz is required. The existing `start_here_view`, `start_here_category` and `start_here_book_click` events are retained and tested with intercepted analytics requests.

### Books and navigation

The catalogue and desktop Books menu share one reader-facing group definition: All, Fiction, Thrillers, Love & Relationships, Spiritual, Life & Growth, Upcoming. This is a presentation mapping of real genre/category fields, not a database taxonomy migration. All books remain available through All; adding a new editorial category does not automatically create another public filter.

Language and title search combine with the interest filter. Selections are stored in the URL, survive reloads and browser Back, and respond to another navigation-menu choice on the same page. Legacy Thriller/Romance/Memoir/Devotional/Career Development/Personal Growth links still resolve. Legacy `status=Upcoming` links also remain supported. Readers get a result count and Clear filters action. Catalogue cards retain covers, titles, language, hooks, date-based status and Explore Book rather than retailer button lists.

### Book pages

The existing visual themes, approved copy, full synopsis, genuine review query, related articles and Reader Circle sections remain. Every book now has a short excerpt of its existing synopsis near the title, followed by its purchase information. The full synopsis has a visible heading. The feedback invitation follows the purchase context.

Known English/Hindi translation pairs link in both directions, displaying the other edition's computed status. Related books include language/status and prioritize published titles. Hindi thriller newsletter copy now concerns suspense rather than devotional reading; devotional pages retain respectful spiritual wording.

Purchase links are consolidated by normalized URL across dedicated and legacy fields. Distinct URLs, formats and storefronts are preserved; query parameters are not stripped. Invalid URLs and placeholders do not render purchase/sample/trailer buttons. Missing purchase information gets a neutral message. Goodreads is a review destination, not a Buy button in the purchase panel. Phase 01's Release date rules still gate publication and verified preorders.

Format details come only from supplied format/Kindle/Paperback fields or explicit legacy labels. Recognized Amazon India/US and Flipkart hosts identify storefronts, not shipping eligibility. Generic listings say “See retailer for formats.” A stored syntactically valid URL is not a claim that retailer stock or checkout was independently verified.

### Where to Buy

Book-detail links carry the selected edition to `/where-to-buy/?book=<slug>`. Readers can change editions with a labeled selector; direct links and Back preserve their selection. The default view contains books with purchase destinations. A selected title without supplied destinations still has its own clear status and Explore the Book link.

The bookstore directory consolidates ten photographs into eight named locations, merging names case-insensitively and ignoring whitespace differences while retaining the photographed titles. Supplied branch text and distinct cities stay separate. Unlabeled images do not invent a store. Bookstore data-load errors are distinguished from an empty directory.

“Bookstore photographs” and “Photographed here” replace claims of current inventory. Both the directory and book-page photo copy advise contacting the store before visiting. Missing addresses, branch names and map links were not fabricated.

## Content and limitations

[Content inventory and author tasks](phase-03-content-tasks.md) records all 15 books and the missing information. Four published editions still lack purchase URLs: A Journey of Grace, Bhagavad Gita and Me, and both Zero Account editions. None of the books has an author/compiler note; the structured formats field is empty on all records. Existing dedicated format fields are used where present. Only Offbeat Love has a supplied sample URL; independent web inspection of that endpoint was unavailable.

The bookstore source has photographs, names and cities, but no verified branch/address/contact/map/stock-date fields. These are content tasks for the author; the interface supports honest discovery without inventing them. The existing stored-status discrepancy for English Zero Account remains a separate data-maintenance issue; public status continues to follow Release date.

## Validation

| Check | Result |
|---|---|
| Typecheck and lint | Passed after the final layout change. |
| Unit tests | **63 passed**, including 11 new discovery, purchase and bookstore cases. |
| Full browser regression | **249 passed**, including the Phase 01 and Phase 02 regressions. |
| Final layout verification | **88 passed** across reader journeys, accessibility and text contrast after moving the feedback invitation below the book information. |
| Production build | Passed; **40 routes** prerendered. |
| Production-build browser tests | **15 passed**, including the new Where to Buy startup/layout checks and selected-edition deep link. |
| Content validator | 15 books and 3 posts; **0 failures, 6 source-data warnings**. |
| Link validator | 40 pages; **0 failures, 0 warnings**. |
| Build SEO validator | 40 pages; **0 failures, 14 existing title/description-length warnings**. |
| Visual and responsive review | Eight widths tested; final desktop/mobile captures have one H1 and no horizontal overflow. |
| Whitespace check | Passed before commit. |

The first targeted run exposed an incorrect test selector for an empty-state paragraph; that selector was corrected. The first full run exposed a test clicking before an edition transition finished; it now waits for the target edition heading. The full suite then passed. The final feedback-panel move was followed by the 88 affected browser checks and a fresh production build, its 15 tests, link and SEO validators. No unresolved test failures remain.

The evidence capture also now waits for the static-to-interactive page replacement before measuring; transient hidden copies from the initial capture were not accepted as final results. The final captures show one H1 throughout.

Tests cover legacy and new filters, reload/Back/same-page navigation, all 15 book detail pages, future/unknown-date purchase restrictions, malformed optional URLs, duplicate destinations, edition switching, bookstore deduplication, keyboard reading paths and intercepted analytics. No live newsletter signup or purchase was performed. Detailed logs remain in ignored `reports/phase03-*.log` files alongside the checkout.

No dependencies changed. Previously recorded dependency advisories were not re-audited in this phase. Missing author-supplied content and the existing source-data/SEO warnings are documented above rather than replaced with invented information.

## Review evidence

The established site palette, typography and book artwork were preserved. Before/after captures cover Start Here, Books, Shadow Code's detail page and its selected purchase directory at 390 px and 1440 px. The eight-width browser suite additionally checks 320, 375, 430, 768, 1024 and 1920 px.

- [Start Here before](../../phase-03-evidence/before/start-here-1440.png) / [after](../../phase-03-evidence/after/start-here-1440.png).
- [Books after](../../phase-03-evidence/after/books-1440.png).
- [Book detail after](../../phase-03-evidence/after/book-detail-390.png).
- [Selected purchase page after](../../phase-03-evidence/after/where-to-buy-1440.png).
- [Measured page data](../../phase-03-evidence/after/metrics.json).

These are local checks, not a production audit or a claim about conversion lift. Phase 03 is available in the local preview at http://127.0.0.1:4176/ while its preview process is running. Publication requires separate approval.
