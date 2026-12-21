# Phase 01 — Release Status Report

**Full revalidation, 21 December 2026 at approximately 13:56 UTC:** typecheck, lint, 47 unit tests, 211 browser tests, 12 production-build browser tests and the 40-route build pass. Current-data checks pass for all 15 built book pages. One stored-status mismatch and 16 dependency advisories remain. The live निर्दोष गैंगस्टर date is now 2 November 2025. See the [revalidation report](phase-01-revalidation-report.md) for current results; earlier observations below remain historical.

**Latest recheck, 21 December 2026 at approximately 13:48 UTC:** all six missing dates are now recorded in the live Book table. The release validator now reports only the English Zero Account stored-status mismatch. See the [publication recheck](phase-01-publication-recheck.md) for the current dates and results. The original audit below and its rollback backup are retained as historical evidence; its missing-date counts are superseded by this recheck.

Date: 21 December 2026. Website: https://authorgaurav.com/.

**Local implementation and code checks are complete. Phase 01 is not ready for acceptance or deployment:** six Release dates are missing, English Zero Account has a stale stored status, the reviewed database patch remains unapplied, and the existing dependency lockfile has security advisories. No facts were invented. No push, deployment, or live database write occurred. Phase 02 has not begun.

## A. Rollback checkpoint

| Item | Value |
|---|---|
| Checkpoint | Phase 01 |
| Annotated tag | Phase-01 |
| Rollback branch | rollback/phase-01 |
| Baseline SHA | 02abb80601dabc864f8e1ae9bd3534e1e4706a8a |
| Integration baseline for reviewing this change | 0a0ea3e1fa0742537b53cf5df2ba81efca063935 |
| Working branch | phase-01-release-status |
| Database backup | [All 15 original Book rows](../backups/phase-01-books-before.json) |
| Status | Preserved; tag was not moved |

The work is in an isolated local repository under this task's outputs/authorgaurav-phase-01. The original source checkout was left intact. The checkpoint preserves its existing local work; current production commits were then merged before Phase 01 edits. See [checkpoint details and recovery steps](checkpoints/phase-01.md).

The remote main SHA was bddc86a7cee64ab439dfe5d1ab2e74bb41a2238d. Its [Deploy to GitHub Pages run 151](https://github.com/gauravmishra65/authorgaurav/actions/runs/50707366138) succeeded. Production SHA is recorded from this deployment evidence, not an independently exposed runtime identifier.

## B. Publishing order — complete central Book table

Source: public.authorgaurav_books in Supabase project amblonweizpfqdebersh. Ordering uses release_date alone, oldest first here. The site catalogue uses newest first. Same-date ties use slug only to make ordering reproducible; ties do not imply a time of day. Undated books remain unranked. There are 15 records, 9 dated and 6 undated; no duplicate slugs were found.

Each English/Hindi edition is a separate database row and product URL, so latest release is edition-aware. Translation dates do not overwrite the other edition's date. Marketing priority and sort_order never determine chronology.

| Order | Book | Language | Release date | Stored DB status | Calculated status on 21 Dec 2026 | Recorded retailer/pre-order links |
|---:|---|---|---|---|---|---|
| 1 | श्री ललितासहस्रनाम | Hindi | 2026-06-21 | published | Published | [Flipkart](https://www.flipkart.com/shri-lalitasahasranama/p/itma794e39fd9895?pid=9789347971334&lid=LSTBOK9789347971334AE1LX1&marketplace=FLIPKART&q=Gaurav+mishra+&store=bks&srno=s_1_24&otracker=search&otracker1=search&fm=organic&iid=e46758ba-b2d3-4601-a480-2122f39c6fc2.9789347971334.SEARCH&ppt=None&ppn=None&ssid=kp0ogrjpj40000001785596315160&qH=d87498b2caa3c662&ov_redirect=true&ov_redirect=true); [Kindle](https://www.amazon.in/dp/B0H8K4TB7K); [Paperback](https://www.rajmangalpublishers.com/book/shri-lalitasahasranama) |
| 2 | श्री विष्णु सहस्रनामः | Hindi | 2026-06-21 | published | Published | [Flipkart](https://www.flipkart.com/sri-vishnu-sahasranama/p/itma454801081517?pid=9789347971310&lid=LSTBOK9789347971310RD8LBA&marketplace=FLIPKART&q=Gaurav+mishra+books&store=bks&srno=s_1_3&otracker=search&otracker1=search&fm=organic&iid=24084dc2-3752-490b-9574-5965ccc771f4.9789347971310.SEARCH&ppt=None&ppn=None&ssid=mrjmpra2tc0000001785588068468&qH=2f8f56e1b3a340c6&ov_redirect=true&ov_redirect=true); [Kindle](https://www.amazon.in/dp/B0H7QF98RN); [Paperback](https://www.rajmangalpublishers.com/book/sri-vishnu-sahasranama) |
| 3 | शैडो कोड | Hindi | 2026-07-28 | published | Published | [Flipkart](https://www.flipkart.com/the-shadow-code/p/itm1f959a1460c79?pid=9798906069313&lid=LSTBOK9798906069313KHSZSW&marketplace=FLIPKART&q=Gaurav+Mishra+&store=bks&srno=s_1_21&otracker=search&otracker1=search&fm=search-autosuggest&iid=8e251132-b6ea-490c-a19f-3bda373ccb6d.9798906069313.SEARCH&ppt=sp&ppn=sp&ssid=1pvzyei8gg0000001789536855655&qH=cb043dd61c4c2576&ov_redirect=true&ov_redirect=true); [Kindle](https://www.amazon.in/dp/B0HBX51KK7); [Amazon-IN](https://www.amazon.in/Shadow-Code-%E0%A4%B6%E0%A5%88%E0%A4%A1%E0%A5%8B-%E0%A4%95%E0%A5%8B%E0%A4%A1/dp/B0HCYYNW92/ref=sr_1_1?crid=16T0JF9SWDAUZ&dib=eyJ2IjoiMSJ9.CKhxTuJoPiYMTkcwY3E3PsEteeh17C-I5xtcCs6W42zuVLkZfTHgFL3AOyuXXay6aOoClab9OBg6QYXj2qgqM2Lfyw72f4OeScFAX9YLJhFbl3Q7fcs_Pftx8WJsofWRHzuG3_iEg8XMF1Le7vNY-WJpEcvUIjrGYUDNpQ5rtiEnfzl0wtxXngv-5auvINWC7bEsfmS_CNm5EvNLS3adXHwCb-npLatRWq0oEmUMvtE.0z3WpmVKHJcRKX9_WRbFUpgylRISZgHWLvCubmLXZQo&dib_tag=se&keywords=shadow+code&qid=1789536919&sprefix=shadow+code%2Caps%2C373&sr=8-1); [Amazon-US](https://www.amazon.com/Shadow-Code-Hindi-Gaurav-Mishra/dp/B0HCZHKYZQ?ref_=ast_author_dp_rw&th=1&psc=1&dib=eyJ2IjoiMSJ9.w-E2D1lceRznAqSneNxpRv4Xcq6lOsFhhOExK9_4rHqOosTV1wdCY-7eIoG6Uj7w0l2DEVuOUlz2rWWXfRT3Nob5Cd_RXIj1s8yO8bNHvQBi9n205XgfuvxNKSojUzNHcfPsV8Z6BYegrUC0lPi_0H3HGY2cePNg7fEWTxvhF3zjNv9SXvfAW2hcrfjJx8j9.QMomCElOqz4je-7Gej2fZ0W1M2SsNLLx3qXaU6IIBMg&dib_tag=AUTHOR); [Paperback](https://notionpress.com/in/read/the-shadow-code); [Shopify](https://gauravauthor.myshopify.com/) |
| 4 | Shadow Code | English | 2026-07-29 | published | Published | [Flipkart](https://www.flipkart.com/shadow-code-some-secrets-buried-others-encoded/p/itm1804b927c1625?pid=9798906063656&lid=LSTBOK97989060636566SJBBG&marketplace=FLIPKART&q=Shadow+code+notion&store=search.flipkart.com&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=67c528c0-549e-4f18-b666-e1c0a9e36946.9798906063656.SEARCH&ppt=sp&ppn=sp&ssid=g4rq44vdm80000001785252199717&qH=d26e05f64f0f1427&ov_redirect=true&ov_redirect=true); [Kindle](https://www.amazon.in/dp/B0HC7KM1D6); [Amazon-IN](https://www.amazon.in/Shadow-Code-secrets-buried-encoded/dp/B0HBCYHVJK/ref=sr_1_2?crid=3D18NZPL8LYTP&dib=eyJ2IjoiMSJ9.CKhxTuJoPiYMTkcwY3E3PsEteeh17C-I5xtcCs6W42z6EJM3QFA4a8w9rxAom-6ttvknm6myUlL8gGvX4Jj-G76D-ZVendXaSmtFpL0G5110P06i1oHG_B1MVka1Rc5SYKI0qUumIUZ8pn2r3dtjMjn5388zsRmxl0qcw6yrvi100rAzcBVmjQ1ajWkLiPgu2KQWkkfbiD9K_TFiK9RppZr-fRf1h5kg3vyrExi3AkQ.xWS7uCgbDvx6U9uL6HTZOk6oDqLTEKgCINi6AwEvzuk&dib_tag=se&keywords=shadow+code&qid=1790956016&sprefix=shadow+code%2Caps%2C446&sr=8-2); [Amazon-US](https://www.amazon.com/dp/B0HBX88RSW); [Paperback](https://notionpress.com/in/read/shadow-code); [Shopify](https://gauravauthor.myshopify.com/); [Shopee](https://shopee.sg/Shadow-Code-by-Gaurav-Mishra-i.244212923.40384006755?extraParams=%7B%22display_model_id%22%3A381438217240%2C%22model_selection_logic%22%3A3%7D) |
| 5 | The Complete Interview Success Guide - 2026 Edition | English | 2026-08-15 | published | Published | [Kindle](https://www.amazon.com/dp/B0HDTKZ28Z); [Amazon-IN](https://www.amazon.in/dp/B0HFRFMS7B/ref=sr_1_3?crid=3RDFSI52CXIXT&dib=eyJ2IjoiMSJ9.Yk3Lr7OFMyI1uTNpkJrXGWnCmJkwOnEPkDEVvqd1gd2g5uY4mbCviJkfv_7GtrUQpSCvSJIanHa9KiDb6PnHX6rOkIJkIC0iCfrlAYOTPXE._7Q95qkhWeQWACGxeZsWUKES-HmQl3AAgeBuXPcw5FI&dib_tag=se&keywords=gaurav+mishra+book&qid=1787155188&sprefix=gaurav+mishra+%2Caps%2C341&sr=8-3); [Paperback](https://notionpress.com/in/read/the-complete-interview-success-guide-2026-edition) |
| 6 | The Friend You Keep | English | 2026-09-30 | published | Published | [Flipkart](https://www.flipkart.com/friend-you-keep/p/itm9fb59ad862641?pid=9798907630741&lid=LSTBOK9798907630741IHYYKA&marketplace=FLIPKART&q=gaurav+mishra&store=bks&srno=s_1_3&otracker=search&otracker1=search&fm=search-autosuggest&iid=b894fedb-2430-4e25-b39c-99c164bfaf09.9798907630741.SEARCH&ppt=sp&ppn=sp&ssid=6zyskkr2xc0000001790602901648&qH=b4c7b1867376abc0&ov_redirect=true&ov_redirect=true); [Kindle](https://www.amazon.in/dp/B0HLL5ZJCN); [Amazon-IN](https://www.amazon.in/dp/B0HKWP7SDK/ref=sr_1_1?crid=35YSOH8SO1VIJ&dib=eyJ2IjoiMSJ9.0vwppYRYscYshVZ5AsjO_rAiXL28_P7gasG9Ln1uHUHa3GsekzrAqatW-__KzC8OSrO86K7QPSVfOn7zEXQXgfD-DjCnMBbmASX-RoVp_cKOF_qtJhGeprrIP82NVN4IQIKwfJY2c_BEctgjI1O_Lqe4DR4KGm-1ZbSwU1piJ6N71OkWRyFbjXp2EMwNIfNw5L35IDiRMB50SvViJRp0fWuM56U-qZM-KooAS56aXN4.RkUvo05m4DRdwuBb3AaDd-bZiQ3ClQqPK41JV6ThjUc&dib_tag=se&keywords=the+friend+you+keep&qid=1790602736&sprefix=%2Caps%2C394&sr=8-1); [Amazon-US](https://www.amazon.com/Friend-You-Keep-Meaningful-Friendships/dp/B0HKWP7SDK/ref=sr_1_2?crid=2T7HYPLKWOTGF&dib=eyJ2IjoiMSJ9.Yoj5HJKKt_7FQdQZTzfVYtUc4JxRBoCl0UbMjp8Lj8dQZwOZUPUzPUXuovEqThkJ2JnW9nZtJ7ahVmRlMCKzxNgs9xLnsqj9DMQt5fkpH77i5RpK1Hnu_ePCInRAhsrwEW7okWlbLmYTkGyPLO0UtGwHCT7MFFFlGRapHDFEjcfULQ_scRR1kmPQmxqWpE0_jT0nxUi7_KXI_sj90Jy5A77SVcu0cmhDUOyPHxOBmco.LqFAnTEOJiiMlJKvGMFYT6nBiPAW1Zw7t_5eZKGRXR4&dib_tag=se&keywords=gaurav+mishra&qid=1790940098&sprefix=gaurav+mishra%2Caps%2C377&sr=8-2); [Paperback](https://www.amazon.in/dp/B0HKWP7SDK/ref=sr_1_1?crid=35YSOH8SO1VIJ&dib=eyJ2IjoiMSJ9.0vwppYRYscYshVZ5AsjO_rAiXL28_P7gasG9Ln1uHUHa3GsekzrAqatW-__KzC8OSrO86K7QPSVfOn7zEXQXgfD-DjCnMBbmASX-RoVp_cKOF_qtJhGeprrIP82NVN4IQIKwfJY2c_BEctgjI1O_Lqe4DR4KGm-1ZbSwU1piJ6N71OkWRyFbjXp2EMwNIfNw5L35IDiRMB50SvViJRp0fWuM56U-qZM-KooAS56aXN4.RkUvo05m4DRdwuBb3AaDd-bZiQ3ClQqPK41JV6ThjUc&dib_tag=se&keywords=the+friend+you+keep&qid=1790602736&sprefix=%2Caps%2C394&sr=8-1) |
| 7 | Zero Account (ज़ीरो अकाउंट) | Hindi | 2026-10-30 | published | Published | None recorded |
| 8 | Zero Account | English | 2026-11-12 | upcoming | Published | None recorded |
| 9 | Bhagavad Gita and Me | English | 2026-11-20 | published | Published | None recorded |
| — | अनूठा प्यार | Hindi | Missing | published | Unknown | [Flipkart](https://www.flipkart.com/anootha-pyar/p/itm7a14b829b97ff?pid=9789347971105&lid=LSTBOK9789347971105NA41EQ&marketplace=FLIPKART&hl_lid=&q=Gaurav+mishra+books&store=bks&ctx=eyJkZWxpdmVyZWRCeSI6IjE3ODQ1MTYzNzYyMzMiLCJkaXNwbGF5UHJpY2UiOiIxMjgifQ==&fm=eyJ3dHAiOiJwcm9kdWN0Q2FyZExpc3QiLCJwcnB0Ijoic3AiLCJtaWQiOiJQUk9EVUNUIn0&_refId=&_appId=CL); [Kindle](https://www.amazon.in/dp/B0H1ZZXCKX); [Paperback](https://www.rajmangalpublishers.com/book/anootha-pyar) |
| — | A Journey of Grace | English | Missing | published | Unknown | None recorded |
| — | निर्दोष गैंगस्टर | Hindi | Missing | published | Unknown | [Flipkart](https://dl.flipkart.com/s/2mY9kTNNNN); [Kindle](https://www.amazon.in/dp/B0CVF8DV2B) |
| — | Offbeat Love | English | Missing | published | Unknown | [Flipkart](https://www.flipkart.com/offbeat-love/p/itm4be08e7338085?pid=9789347971327&lid=LSTBOK9789347971327O0Z7IS&marketplace=FLIPKART&q=Gaurav+mishra&store=bks&srno=s_1_21&otracker=search&otracker1=search&fm=organic&iid=bb2bd737-da03-47a6-813c-094bfa9578d3.9789347971327.SEARCH&ppt=None&ppn=None&ssid=qus31bhw3k0000001785596116091&qH=4d71f51f96a42e21&ov_redirect=true&ov_redirect=true); [Kindle](https://www.amazon.com/dp/B0H2HDPTKV); [Amazon-US](https://www.amazon.com/dp/B0H2HDPTKV); [Kindle](https://www.amazon.com/dp/B0H2FQ9LSR); [Paperback](https://www.rajmangalpublishers.com/book/offbeat-love) |
| — | Operation Reyes | English | Missing | upcoming | Unknown | None recorded |
| — | The Letter They Buried | English | Missing | upcoming | Unknown | None recorded |

These are recorded retailer destinations, not a claim of current inventory in every country. Existing link validation checks local destinations/assets and URL integrity; it does not prove third-party stock. No verified pre-order records exist. Full original URLs, SEO fields, timestamps and all other available Book columns are preserved in the backup. marketing_priority, publication_status and dedicated preorder columns do not exist in this schema; featured is the campaign field.

## C. Latest published book

**Bhagavad Gita and Me — English — 20 November 2026**, calculated from the greatest valid Release date on or before 21 December 2026. This conclusion covers the dated catalogue; missing dates prevent certifying chronology across all 15 books. The book is stored as published but has no retailer links. The UI says Published and does not invent purchase availability.

## D. Featured marketing book

**Shadow Code — English**, the only row with featured=true. Its date is 29 July 2026, independent of its campaign placement. The homepage uses Featured Book; the announcement reads “Shadow Code is available in English and Hindi.” The Media section now uses Latest Release from the date calculation.

## E. Upcoming books

There are no valid future Release dates in the current table. Operation Reyes and The Letter They Buried are stored as upcoming but have no date. They are reported as unknown and display “Publication date to be confirmed” until the author confirms dates. English Zero Account's recorded date is 12 November 2026, already past; its old upcoming value does not control the public UI.

## F. Pre-order books

None. The new rule requires a future Release date and an HTTP(S) retailer URL with an explicit pre-order verification date. Existing generic retailer links and the old preorder status do not qualify.

Verification is stored in each relevant existing buy_links JSON entry as kind="preorder" and verifiedAt="YYYY-MM-DD". The admin editor exposes the verification date and clears it whenever the URL changes. The author must first check that the destination actually accepts pre-orders. No fabricated verification records were added, and no schema change is needed.

## G. Contradictions found

| Surface | Prior problem | Resolution |
|---|---|---|
| Shared release helper | Marketing fallback and legacy status could override chronology | Date-only status and latest selection; campaign selection is separate |
| Desktop/mobile header | Title-specific campaign CTA could imply the latest title | Explore the Books → /books/ |
| Announcement | Hardcoded title, grammar and perpetual “new thriller” | Central featured book and recorded edition availability; no permanent new claim |
| Home | Marketing book and release chronology were conflated | Separate date-derived Latest Release and Featured Book |
| Cards/carousel/catalogue | Stored status controlled Coming Soon/Preorder | Shared computed labels; New Release expires after 90 days |
| Book details | Past dates, stored status and missing links yielded contradictory labels | Shared status; real calendar date; neutral unconfirmed availability |
| Media | Current Release actually selected the campaign book | Latest Release from the same Book-table calculation as Home |
| ReleaseDetails | Missing format URL was treated as Coming Soon; future URL implied preorder | One publication state and only eligible retailer links; no invented per-format availability |
| Countdown | Completion text named Shadow Code regardless of book | Generic scheduled-date message without a stock claim |
| Start Here | Recommendations did not disclose unconfirmed publication state | Current status shown; exploration CTA for unconfirmed/upcoming books |
| Where to Buy | Purchase visibility depended only on URL presence | Shared date/pre-order eligibility; undated entries do not gain purchase claims |
| Structured data | No strict date validation; format URLs could imply availability regardless of date | Valid Release date only; formats only on published records; no InStock/offers invented |
| SEO/Open Graph | Stored copy could retain stale release claims | Preserve editorial SEO; replace stale status copy and append computed upcoming state |
| Hindi Zero Account | Escaped quotes and trailing parenthesis in database tagline | Central text normalization plus guarded database correction file |
| Admin | Independent editable status could drift from Release date | Read-only computed display; compatibility status saved from shared calculation |

The News page receives the corrected global header/announcement. Historical articles were reviewed rather than blindly rewritten. One unresolved historical inconsistency remains: “Shadow Code is here” is dated 16 July 2026 and says available in Kindle/paperback, while the Book table's English Release date is 29 July 2026. The author should confirm whether an earlier format release explains this; neither date nor article was fabricated or silently rewritten. The 18 September Friend You Keep article describes the book but does not claim immediate availability, so it was preserved. Media's existing factual Shadow Code press-release copy remains separate from its dynamic latest-release block. InterviewResources “Coming Soon” refers to a downloadable resource, not a book publication.

## H. Corrections and rules implemented

- One shared releaseStatus utility powers pages, labels, SEO, catalogue order, and the new database audit.
- Date-only comparisons use UTC calendar days, including release day. The original ISO database values are never reformatted in storage. Public English dates read “18 September 2026”.
- Published means a valid date on/before today for these public Book records. A missing/invalid date yields unknown, never an invented release date or chronology rank.
- New Release is limited to publication ages 0–89 days; day 90 expires it. Featured never implies latest or new.
- Known retailer URLs remain separate evidence from the date. No retailer links means no purchase button or claim of stock. Pre-order links need explicit verification.
- The legacy status column is retained for compatibility and audit comparison, but no public component uses it to decide publication state. Admin saves derive its value when a valid date exists. No live schema was changed.
- Hindi punctuation is corrected at the central book-data boundary for local rendering and metadata. The source-database correction is prepared for approval.
- The catalogue's generated sitemap now includes the current Bhagavad Gita product route. Existing local and production changes outside Phase 01 were preserved.

## I. Files modified or added

Phase 01 files relative to integration baseline (the checkpoint-to-current diff additionally includes pre-existing production updates):

- backups/phase-01-books-before.json
- docs/checkpoints/phase-01.md
- docs/phase-01-proposed-book-corrections.sql
- docs/phase-01-release-status-report.md
- e2e/phase01-release-status.spec.ts
- e2e/smoke.spec.ts
- package.json
- public/sitemap.xml
- scripts/validate-release-status.mjs
- src/components/AnnouncementBar.tsx
- src/components/BookCard.tsx
- src/components/BookHero.tsx
- src/components/BookLaunchHero.tsx
- src/components/BookPurchasePanel.tsx
- src/components/BookStructuredData.tsx
- src/components/MobileNavigation.tsx
- src/components/Nav.tsx
- src/components/ReleaseCountdown.tsx
- src/components/ReleaseDetails.tsx
- src/data/announcement.ts
- src/data/books.ts
- src/lib/adminQueries.ts
- src/lib/bookText.ts
- src/lib/queries.ts
- src/lib/releaseStatus.test.tsx
- src/lib/releaseStatus.ts
- src/pages/BookDetail.tsx
- src/pages/Books.tsx
- src/pages/Home.tsx
- src/pages/Media.tsx
- src/pages/StartHere.tsx
- src/pages/WhereToBuy.tsx
- src/pages/admin/AdminBooks.tsx

Use git diff 0a0ea3e1fa0742537b53cf5df2ba81efca063935 to review Phase 01. The immutable Phase-01 tag retains the earlier full local baseline. Generated screenshots/test logs are outside tracked source; credentials and caches remain ignored.

## J. Database changes

**Applied to live database: none.** All reads were read-only; the 15-row backup was exported before corrections were prepared.

[Proposed guarded SQL](phase-01-proposed-book-corrections.sql) contains only:

1. zero-account-hindi.tagline → “सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।”
2. the-zero-account.status: upcoming → published, conditional on the recorded release_date still being 2026-11-12.

Both updates check the original updated_at and original value; changes to those guarded values or timestamps cause the transaction to abort for review. No release date, title, featured flag, retailer URL, SEO field or other row is changed. SQL is prepared, not executed. Database triggers may update updated_at when later approved.

| Book | Release date | Calculated status | Stored status | Status match? | Action |
|---|---|---|---|---|---|
| श्री ललितासहस्रनाम | 2026-06-21 | Published | published | Yes | No date/status change. |
| श्री विष्णु सहस्रनामः | 2026-06-21 | Published | published | Yes | No date/status change. |
| शैडो कोड | 2026-07-28 | Published | published | Yes | No date/status change. |
| Shadow Code | 2026-07-29 | Published | published | Yes | No date/status change. |
| The Complete Interview Success Guide - 2026 Edition | 2026-08-15 | Published | published | Yes | No date/status change. |
| The Friend You Keep | 2026-09-30 | Published | published | Yes | No date/status change. |
| Zero Account (ज़ीरो अकाउंट) | 2026-10-30 | Published | published | Yes | No date/status change. |
| Zero Account | 2026-11-12 | Published | upcoming | No | Guarded status correction prepared; confirm date before applying. |
| Bhagavad Gita and Me | 2026-11-20 | Published | published | Yes | No date/status change. |
| अनूठा प्यार | Missing | Unknown | published | Unverifiable | Author must supply confirmed date. |
| A Journey of Grace | Missing | Unknown | published | Unverifiable | Author must supply confirmed date. |
| निर्दोष गैंगस्टर | Missing | Unknown | published | Unverifiable | Author must supply confirmed date. |
| Offbeat Love | Missing | Unknown | published | Unverifiable | Author must supply confirmed date. |
| Operation Reyes | Missing | Unknown | upcoming | Unverifiable | Author must supply confirmed date. |
| The Letter They Buried | Missing | Unknown | upcoming | Unverifiable | Author must supply confirmed date. |

## K. Tests and evidence

| Check | Final result |
|---|---|
| npm ci | Passed; locked dependencies installed. Dependency advisories below remain. |
| Typecheck | Passed |
| Lint | Passed |
| Unit tests | 47 passed across 4 files; includes 24 new release/text/rendering tests |
| E2E | 211 passed, including 41 new release consistency tests |
| Production build | Passed; all 40 routes pre-rendered |
| Pre-rendered E2E | 12 passed; page swap, layout shift, mobile menu and active navigation |
| Content validation | Passed: 15 books and 3 posts, 0 failures, 6 warnings |
| Link validation | Passed: 40 pages, 0 failures, 0 warnings |
| Build SEO validation | Passed: 40 pages, 0 failures, 14 advisory length warnings |
| New release-status validator | **Blocked**: 6 missing dates and 1 stored-status mismatch; both live read and snapshot audits agree |
| Git whitespace/diff check | Passed |

The new browser tests exercise all 15 individual book routes at 390px and 1440px plus /, /books/, /start-here/, /media/, /news/ and /where-to-buy/. They verify date/status consistency, schema dates, metadata, purchase suppression, one H1, no placeholder links and no horizontal overflow. A synthetic future publication confirms that a stale published field plus an ordinary retailer URL cannot expose a purchase/pre-order CTA. Existing accessibility and 320px smoke checks also ran. Two contrast failures in the initial run were corrected with an opaque release panel; the final full run passes.

Screenshots: [Home desktop](../../phase-01-evidence/home-desktop.png), [Books mobile](../../phase-01-evidence/books-mobile.png), [Media latest release](../../phase-01-evidence/media-desktop.png), [Hindi Zero Account mobile](../../phase-01-evidence/zero-hindi-mobile.png), [English Zero Account desktop](../../phase-01-evidence/zero-english-desktop.png). [Route evidence](../../phase-01-evidence/routes.json).

Local validator details are in reports/content-validation-report.md, reports/link-validation-report.md, reports/phase-01-validation-summary.json and reports/phase-01-book-audit.json. The content warnings concern duplicate retailer destinations, missing SEO fields on undated/legacy-upcoming records, and unconfirmed bookstore branch distinctions. SEO warnings concern title/description lengths; they are not failed status checks.

The existing lockfile's npm audit reports **16 advisories: 2 critical, 4 high, 10 moderate**. Critical package groups include vite and cross-spawn. The lockfile was not changed in this phase; no automatic upgrades were applied. Review/remediate these before release. This result is recorded as a release gate, not a claim that dependency security passes.

## L. Remaining author input and acceptance gates

1. Supply confirmed Release dates for Offbeat Love, अनूठा प्यार, निर्दोष गैंगस्टर, A Journey of Grace, Operation Reyes and The Letter They Buried. Until then, their public state is unknown, they are excluded from latest selection, and their purchase CTAs are suppressed. Existing recorded links are retained in the database/backup.
2. Confirm English Zero Account's 12 November 2026 date and Hindi Zero Account's 30 October 2026 date. Both dates are past as of this audit, but neither edition has a retailer URL; no availability claim is made.
3. Provide verified retailer/format links for Zero Account, Bhagavad Gita and Me, and A Journey of Grace if purchase buttons are wanted. Do not infer links from titles.
4. Clarify the 16 July Shadow Code news availability wording versus the 29 July Book-table date.
5. Review the exact proposed two-field SQL correction and resolve the dependency advisories. The SQL has not been applied to the shared production database.
6. Rerun the strict release audit after the data is approved and updated. All current code checks pass, but full catalogue chronology cannot be certified with missing dates.
7. Explicit approval is required before pushing any commit/tag/branch, applying the live-data patch, or deploying. No such approval was assumed, and none of these actions occurred.

**Acceptance:** local code implementation verified; factual-data and release-security gates remain open. Phase 01 must be reviewed and accepted before Phase 02.
