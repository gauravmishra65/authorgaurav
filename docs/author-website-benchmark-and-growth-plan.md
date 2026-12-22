# Author website review and growth plan

Reviewed 22 December 2026. Audience priority: India and Singapore equally. Book numbers remain under the author's control; no existing order values were changed.

## Recommendation

Keep the literary identity and make the books easier to discover, sample and buy. The strongest opportunity is a shorter mobile journey from arrival to a suitable book, supported by dependable email delivery and accurate regional purchase information. A new wallpaper alone will not solve these problems.

“World best” is an ambition, not a verifiable ranking. Judge this work by reader comprehension, accessibility, reliable transactions, qualified search traffic and returning readers. The comparisons below concern observed website features; competitor conversion rates and private traffic figures were not available.

## What was examined

- Live Home, Books, Media, Shadow Code, Start Here and a newly published Journal article at 375px and 1440px; Home additionally at 768px and 1920px.
- Four official author sites and zero-account.com at mobile and desktop widths: 24 page/viewport observations in total. All returned HTTP 200. No horizontal overflow was detected in the 14 sampled authorgaurav.com views.
- Computed fonts, sizing, page length, backgrounds, navigation, mobile cover visibility and purchase paths; screenshots were captured after fonts loaded.
- Source code, public book/photo data, existing newsletter integration records, live search metadata and authenticated Google/Bing dashboards.

Local evidence is in `outputs/author-site-review-2026-12-22/` alongside this repository: `observations.json`, the before screenshots, `after-observations.json` and `after-*.png`. Measurements are a dated browser snapshot, not field performance statistics or a complete accessibility certification.

## Lessons from established author websites

| Benchmark | Observed strength | Application to authorgaurav.com |
|---|---|---|
| [James Clear](https://jamesclear.com/) | A prominent book, specific chapter offer and a clear newsletter path. | Make the reading sample concrete and immediate. Follow with one useful subscription offer and working delivery. Keep the author's own voice and verified claims. |
| [Brandon Sanderson](https://www.brandonsanderson.com/) | Start Here, reading guidance, free fiction and an extensive reader community. | Develop the existing Start Here routes into a short choice: interest, language, recommended first book. Keep the smaller site's navigation compact. |
| [Stephen King](https://stephenking.com/) | Covers, release dates, purchase/excerpt links, upcoming works and dated news are distinct. | Preserve release-date truth while making one book's sample and purchase action prominent. Keep marketing priority separate from publication chronology. |
| [Colleen Hoover](https://www.colleenhoover.com/) | Strong cover visibility, reading-order guidance and direct commerce. | Let the books lead the page. Consider signed copies only after stock, delivery regions, fulfilment and support are established. |

These are useful reference patterns rather than a ranked list of the world's best designs. Their celebrity, sales claims and merchandising operations should not be copied into this site's positioning.

## Visual findings and proposed design specification

| Area | Current evidence | Recommendation | Priority |
|---|---|---|---|
| Mobile first screen | At 375px, Home spends most of its first screen on the author introduction; the Books intro and filters occupy nearly the first 1,000px before a cover appears. | Place a recognisable book cover, one-sentence hook and sample/book action within the first mobile screen. Shorten the Books introduction and collapse secondary filters behind an accessible Filters control. | High |
| Homepage length | Approximately 4,845px at 1440px width and 8,443px at 375px in the snapshot. Length alone is not a defect, but repeated choices dilute focus. | Aim for five purposeful blocks: featured book, choose by interest, small verified proof section, latest Journal, Reader Circle. Put the fuller author biography and catalogue on their own pages. | High |
| Book hero | The tall Shadow Code purchase column pushes the desktop cover low in its hero. | Align the cover with the title; show one primary purchase action and one sample action. Put additional stores/formats in a compact accessible panel. | High |
| Typography | Fraunces headings, Inter body; Hindi uses Noto families. Home H1 is 30px mobile / 48px desktop. Intro is 18px with 29.25px line height. | Retain these families. Use H1 32–36px mobile / 44–52px desktop; H2 24–30px; body 17–18px with 1.6–1.75 line height; labels 14–15px. Test actual Hindi strings, 200% zoom and narrow screens before adopting every token. | Medium |
| Journal hierarchy | Article body is 18px / 31.5px; its section headings were only 16px / 18.88px. | Corrected locally: section headings now scale from 24px to 30px with more separation. Keep the approximately 608px reading column. | Done locally |
| Wallpaper/background | Navy, ivory and restrained grain support the literary tone. Shadow Code has a more intense grid/red atmosphere. | Keep light reading surfaces and a dark feature area. Confine book-specific decoration to the hero or short transition areas; avoid busy photography beneath body copy, autoplay video or persistent particles. | Medium |
| Colour | Main palette includes navy `#101827`, ivory `#f7f3eb`, gold `#b18a4a`, darker gold text `#76572a`. | Keep one primary accent per surface. Use the darker gold for small text on ivory and the existing lighter text accents on dark backgrounds. Test real pairs, not swatches in isolation. | Medium |
| Identity/header | The small illustrated logo is about 81×48px; its author-name lettering is difficult to read. Grey navigation differs from the navy page palette. | Prepare a readable author-name wordmark, preserve approved branding, and use one consistent header surface. Reduce competing social exits near the main book action. | Medium |
| Icons | Existing line icons are mostly functional, around 16–20px. | Standardise stroke and 20/24px sizes; use at least 44px interactive areas. Keep text labels where meaning could be unclear. Remove decorative sparkle/ornament if it serves no purpose; functional arrows and download icons are useful. | Medium |
| Media | Biographies and assets precede a long page. Store photographs were embedded within book details. | Gallery moved locally to Media. Next, add a compact jump menu for biography, assets, bookstore photographs and contact; shorten or hide empty coverage sections. Offer print assets only when suitable files/credits exist. | Done locally / next |
| Book catalogue | The database already stores `sort_order`, but public listing did not use it. | Expose Display order in the admin list and use those numbers in Books. Keep filtering stable and release status independent. | Done locally |

The next homepage design should be reviewed at 375, 768 and 1440px before implementation. A useful acceptance test is whether a new reader can identify the author, choose a book and find its sample without searching through multiple sections.

## Requested changes prepared locally

1. **Display order column:** the existing database field is now visible in the admin book list and editable under the clearer name Display order. Lower numbers appear first; equal numbers use newest release date, then slug for deterministic ties. Unnumbered/invalid values sort last. Admin saves require a non-negative whole number within the database integer range. No migration, renumbering or book-row write occurred.
2. **Catalogue ordering:** `/books/` uses that field and retains the order after filtering. Latest release still uses Release date; featured marketing selection still uses Featured Book. The author will supply replacement order values later.
3. **Zero Account:** added a dedicated website card to Books and a footer link to [zero-account.com](https://zero-account.com/). Both relevant book rows already had this URL, so no data rewrite was necessary.
4. **Bookstore photographs:** moved the gallery to `/media/#bookstores`, with title/store captions. Relevant book pages retain a short link to the gallery. “Bookstore Appearances” replaces “Now in Stores”; “On Shelves Across India” remains the section heading. The accompanying text explains that stock changes and should be checked with the store. Photographs are historical evidence, not live inventory.
5. **Journal:** improved section-heading size and spacing. No article wording was changed.

The Media anchor waits for both book and photo data before scrolling, avoiding a mobile jump to the wrong position. The link uses its book theme's matching background so its text remains readable. These changes were subsequently committed and deployed as recorded below.

## Resolve before a larger campaign

**Release-date contradiction:** the public Zero Account microsite says “ARRIVES MID-NOVEMBER 2026,” while the approved English release date in the main Book table is **15 January 2027**. Correct that separate website's hero, metadata, structured data and any countdown before driving campaign traffic there. Hindi availability must remain distinct. This repository does not own that microsite's source, so it was not silently changed.

**Email delivery:** earlier live integration checks recorded `providerStatus: skipped` because Brevo was not configured. Contact capture is not proof of welcome-email delivery. Connect the provider securely, configure the sender, and verify a real welcome message, promised download and unsubscribe before relying on Reader Circle for acquisition. No email was sent during this review.

**Content warnings:** the current validator reports six warnings: upcoming-book SEO fields for The Letter They Buried, Operation Reyes and Zero Account English; one duplicated paperback/Amazon destination for The Friend You Keep; and ambiguous repeated store captions for Bahrisons and Jain Book Agency. Existing page metadata fallbacks pass the SEO checks. Confirm format/branch details and write specific upcoming-book descriptions rather than inventing them.

## India and Singapore: equal marketing priority

Use the same core author brand and give both markets equal editorial planning time. Equal priority does not imply equal current traffic, automatic location redirects or identical language assumptions.

| Workstream | India | Singapore |
|---|---|---|
| Buying experience | Clear English/Hindi choice and verified India retailer destinations. | Equally visible country choice, with verified local/international delivery and ebook options. Never imply an India-only listing ships to Singapore. |
| Content | Original writing on the books' Indian settings, reading interests and Hindi/English editions where relevant. | Original material tied to the author's genuine Singapore experience, regional readers and book-club interests where relevant. Do not invent residence, events or local coverage. |
| Community | Research suitable book clubs, independent stores, reviewers and literary programmes. | Research suitable libraries, clubs, stores and literary programmes with the same effort. Pitch only after fit and current submission rules are checked. |
| Campaign links | Separate `utm_campaign` / `utm_content` labels for India distribution. | Parallel labels for Singapore distribution, allowing country plans to be evaluated separately. |
| Success | Book-page engagement, sample use, retailer clicks, genuine subscriptions and available sales reports. | The same measures; do not let the larger India baseline hide Singapore progress. |

Start with two substantive Journal pieces per month, supported by genuine notes or examples from the author. Each should answer a reader question, link to one relevant book and include a useful sample or reading guide when available. Alternate distribution work between the two markets. Keep the tone specific and plain; avoid unsupported bestseller claims or generic promotional language.

Recommended first content themes: choosing a first Gaurav Mishra book; reading the Hindi and English editions; the human stakes of a financial thriller; and a book-club discussion around a published title. These are editorial proposals, not claims of keyword search volume. Validate demand using actual Search Console queries before creating a large series.

Use the author site as the main home for biography, catalogue and Journal. Give each microsite a distinct book-specific purpose and link back to the canonical book page. Avoid copying entire articles across domains; maintain the same release facts everywhere. Cross-domain canonical tags should be considered only for genuinely duplicate pages, not applied indiscriminately to all microsite content.

## Search visibility and measurement

Authenticated Google Search Console, Web search, **21 September–20 December 2026**, showed:

| Metric | Observed value |
|---|---:|
| Clicks | 35 |
| Impressions | 2.08k, rounded in the dashboard |
| Average click-through rate | 1.7% |
| Average position | 10.9 |
| India | 29 clicks / 1,469 impressions |
| Singapore | 0 clicks / 8 impressions |

Singapore currently has very little measured search visibility. Equal effort should therefore include building relevant Singapore discovery and verified purchase paths, while retaining India's existing audience; it should not assume that both markets already have comparable reach.

The visible query table showed “gaurav mishra” with 771 impressions and one click. This suggests testing clearer author identity and search-result wording, but the name can refer to other people, and the table does not establish intent. The property-wide average position is not a ranking for every book. This small baseline cannot support claims that a design change will double sales.

Track the next 28 days against the preceding 28, split by India/Singapore, mobile/desktop, branded/non-branded searches and landing page. Use existing first-party events for book views, sample downloads and retailer clicks. A retailer click is an intent signal, not a purchase; reconcile sales only where retailer reports provide evidence. Event counts are not automatically unique visitor counts, so do not invent conversion rates without a valid denominator.

Measure actual mobile performance before setting a speed score. Target Google's good Core Web Vitals thresholds at the 75th percentile: LCP ≤2.5 seconds, INP ≤200ms and CLS ≤0.1. Local screenshot and layout tests do not establish these field results. [Google Web Vitals guidance](https://web.dev/articles/vitals).

The separate [search-engine coverage record](search-engine-coverage-2026-12-22.md) distinguishes submission, discovery and indexing. There is no universal registration that guarantees a listing in every engine.

## Prioritised delivery plan

| Window | Deliverable | Evidence of completion |
|---|---|---|
| First week | Review and publish the prepared catalogue, Media, links and Journal typography changes. Correct the Zero Account microsite date. Connect and test email delivery. | Live mobile check, release facts agree, one real welcome email delivered with working download/unsubscribe. |
| Weeks 2–4 | Redesign the first screen and compact purchase panel; improve country choice, readable branding and media jump navigation. | New readers complete book/sample/buy tasks; keyboard and mobile checks pass; record baseline event counts before launch. |
| Weeks 5–8 | Publish four substantial author-reviewed pieces, improve sample coverage and conduct balanced India/Singapore outreach. | Published useful pages with relevant internal links; actual responses/referrals recorded; no invented endorsements. |
| Weeks 9–12 | Review country/query/landing-page results, repair weak journeys and update evergreen pages. | Compare qualified traffic and reader actions against baseline; document what changed and what remains inconclusive. |

With this traffic level, begin with short reader usability sessions and sequential changes. An A/B test may be underpowered; do not declare a winner from a handful of clicks. No paid campaign, outreach message, newsletter or recurring monitoring task was created by this review.

## Validation and recovery

- Typecheck and lint passed during implementation; 70 unit tests passed.
- The full 277-case browser run initially found two instances of the same new link contrast issue; 275 cases passed. All 30 accessibility and 30 contrast cases subsequently passed after correction.
- Six new catalogue/Media/Journal browser cases pass at 375px and 1440px, including the corrected asynchronous mobile gallery navigation.
- Eight local follow-up page/viewport captures showed no horizontal overflow. Media displays all ten bookstore photographs; Journal section headings measure 24px on mobile and 30px on desktop.
- Production build generated 42 pages; link and built SEO validators each reported zero failures and zero warnings.
- All 15 production-rendering browser tests passed.
- Live SEO validation checked the currently deployed 42 pages with zero failures/warnings. This validates the existing live site, not deployment of these local changes.
- Public content audit: 15 books, five posts, zero failures and six recorded warnings. Release audit: no issues; latest published book remains Bhagavad Gita and Me, marketing book remains Shadow Code.

Baseline commit: `ade9c29` on `phase-04-06-reader-growth`. This work made no database writes. Recovery after a future release is to revert the specific code commit and rebuild; do not overwrite the book table or later author edits. The original Phase 01 checkpoint remains a separate historical baseline.

## Deployment completed — 22 December 2026

Commit `500333f75134b0aa05538a75b1f99fc16d4890db` was pushed to the working branch and then fast-forwarded to `main` following the deployment instruction. [GitHub Pages deployment 157](https://github.com/gauravmishra65/authorgaurav/actions/runs/51071350851) completed successfully, including typecheck, lint, unit tests, the full browser suite, content validation, build, link/SEO checks and production-rendering tests.

Six targeted live checks passed at 375px and 1440px: all 15 books follow the stored numeric order, the Zero Account links are present, the book-page link reaches the ten-photo Media gallery, and Journal headings measure 24px/30px. Production SEO validation passed on all 42 pages with zero failures and warnings. IndexNow accepted the 42 updated public URLs with HTTP 200; this confirms receipt, not indexing. Existing order numbers and database rows were not changed.

The separate Zero Account microsite date correction, email-provider setup and larger design roadmap remain outstanding.


## Follow-up implementation — 22 December 2026

The next mobile discovery, storefront, branding and Media-navigation changes are prepared locally. See [the current 90-day progress record](90-day-plan-progress-2026-12-22.md) for test evidence, the raw event baseline and unresolved email/date inputs. The Book table now reports Zero Account English as 30 January 2027; the separate microsite correction is held for owner confirmation because the earlier instruction was 15 January. This follow-up has not been pushed or deployed.


## Follow-up deployment verified — 23 December 2026

The main-site discovery, collage, featured-book, announcement, storefront and Media-navigation changes are now live in application commit 0cc426b. [Deployment 158](https://github.com/gauravmishra65/authorgaurav/actions/runs/51116168244) succeeded. The current progress record contains CI results, eight live mobile/desktop checks and 42-page production SEO verification. This supersedes the preceding local-only follow-up status; microsite date confirmation and email setup remain pending.
