# Phase 06 — Campaign preparation

Prepared 22 December 2026. No advertising account changes, spending, live ads, audiences or external conversion tags have been created.

## Measurement contract

| Event | Meaning | Use |
|---|---|---|
| `retailer_click` | Reader opened a supplied retailer destination | Outbound intent; **not a sale** |
| `amazon_click` | Amazon subset of retailer clicks | Diagnostic breakdown; do not count both as separate conversions |
| `newsletter_signup` | Backend confirmed a new signup, excluding duplicates/errors | Saved signup; not proof of delivered email |
| `book_view`, `start_here_book_click`, `journal_book_click` | Discovery activity | Funnel diagnostics |

Retailer events carry the book slug, retailer label and destination hostname. Approved-format `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` labels persist within the current browser tab through navigation. Email addresses, click IDs, query strings and fragments are excluded from campaign attribution. Referrer logging keeps only the origin. This first-party event data is not automatically a configured Google Ads or Microsoft Ads conversion.

## Ready-to-review landing URLs

| Platform | Purpose | Landing URL |
|---|---|---|
| Google | English Shadow Code | https://authorgaurav.com/books/the-shadow-code/?utm_source=google&utm_medium=cpc&utm_campaign=shadow-code-en&utm_content=search |
| Microsoft | English Shadow Code | https://authorgaurav.com/books/the-shadow-code/?utm_source=bing&utm_medium=cpc&utm_campaign=shadow-code-en&utm_content=search |
| Google | Hindi Shadow Code | https://authorgaurav.com/books/shadow-code-hindi/?utm_source=google&utm_medium=cpc&utm_campaign=shadow-code-hi&utm_content=search |
| Microsoft | Offbeat Love | https://authorgaurav.com/books/offbeat-love/?utm_source=bing&utm_medium=cpc&utm_campaign=offbeat-love-en&utm_content=search |
| Newsletter | Reader discovery | https://authorgaurav.com/start-here/?utm_source=newsletter&utm_medium=email&utm_campaign=reading-paths&utm_content=main-link |

The existing book pages are the landing pages: synopsis, language/edition choice, actual retailer links and Reader Circle invitation. No thin duplicate advertising pages are necessary. Canonicals omit campaign parameters.

## Draft search-ad copy

Shadow Code headlines: `Shadow Code by Gaurav Mishra` / `Explore the Financial Thriller` / `English and Hindi Editions`.
Description: `Read the synopsis, choose an edition and explore retailer options for Gaurav Mishra's Shadow Code.`

Offbeat Love headlines: `Offbeat Love by Gaurav Mishra` / `A Contemporary Love Story` / `Explore the Book`.
Description: `Explore Offbeat Love, read its synopsis and find the supplied retailer links for your edition.`

Before activation: confirm target country/language and retailer availability, owner budget, ad account and billing, platform conversion setup, any required consent configuration, and a controlled test with the platform's own diagnostics. Keep campaigns paused until these checks are recorded. The owner must separately authorize spending. Do not advertise titles without a genuine purchase/pre-order destination. No sales, rankings, review counts or ROI are claimed.

## Release gates still outside local code QA

- Author approves and publishes the Journal drafts, with real publication dates.
- Owner approves a real newsletter delivery test and confirms the received message/unsubscribe mechanism.
- Print-resolution media assets and missing samples are supplied by the author if wanted.
- Real-user Core Web Vitals require sufficient production field data. Lab scores and scripted interaction timing do not establish field INP.
