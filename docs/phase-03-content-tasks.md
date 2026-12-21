# Phase 03 — Content verification and author tasks

Audited 22 December 2026, Asia/Singapore, against the public Book and reader-photo tables. This is a read-only inventory. Supplied URLs are not a guarantee of retailer stock, correct format, or a successful checkout in every country.

## Catalogue inventory

| Book / edition | Release date | Purchase information | Sample | Themes | Author/compiler note |
|---|---|---|---|---:|---|
| The Friend You Keep (English) | 2026-09-30 | 4 supplied destination(s) | Not supplied | 5 | Not supplied |
| A Journey of Grace (English) | 2026-03-18 | 0 supplied destination(s) | Not supplied | 0 | Not supplied |
| The Letter They Buried (English) | 2027-04-24 | Upcoming | Not supplied | 0 | Not supplied |
| Zero Account (ज़ीरो अकाउंट) (Hindi) | 2026-10-30 | 0 supplied destination(s) | Not supplied | 0 | Not supplied |
| Bhagavad Gita and Me (English) | 2026-11-20 | 0 supplied destination(s) | Not supplied | 0 | Not supplied |
| Offbeat Love (English) | 2025-11-21 | 4 supplied destination(s) | Supplied URL | 4 | Not supplied |
| निर्दोष गैंगस्टर (Hindi) | 2025-11-02 | 2 supplied destination(s) | Not supplied | 0 | Not supplied |
| Shadow Code (English) | 2026-07-29 | 7 supplied destination(s) | Not supplied | 4 | Not supplied |
| अनूठा प्यार (Hindi) | 2025-12-26 | 3 supplied destination(s) | Not supplied | 0 | Not supplied |
| श्री विष्णु सहस्रनामः (Hindi) | 2026-06-21 | 3 supplied destination(s) | Not supplied | 0 | Not supplied |
| The Complete Interview Success Guide - 2026 Edition (English) | 2026-08-15 | 3 supplied destination(s) | Not supplied | 0 | Not supplied |
| Operation Reyes (English) | 2027-03-22 | Upcoming | Not supplied | 0 | Not supplied |
| शैडो कोड (Hindi) | 2026-07-28 | 6 supplied destination(s) | Not supplied | 4 | Not supplied |
| Zero Account (English) | 2026-11-12 | 0 supplied destination(s) | Not supplied | 0 | Not supplied |
| श्री ललितासहस्रनाम (Hindi) | 2026-06-21 | 3 supplied destination(s) | Not supplied | 0 | Not supplied |

The UI omits missing samples, notes and themes. It uses existing synopsis text for the short preview and retains the full synopsis. Existing author-verified reviews and explicitly related journal posts continue to render only when supplied; no reviews or author notes were invented.

## Required author information

1. **Purchase links for four published editions:** A Journey of Grace, Bhagavad Gita and Me, The Zero Account (English), and Zero Account (Hindi). For each, supply the retailer, country/storefront, format, exact URL and date checked. Until then there is no purchase button. Upcoming titles require a verified preorder URL and verification date before a preorder CTA can appear.
2. **Format confirmation:** the structured formats field is empty on all 15 books. Dedicated Kindle/Paperback fields and legacy labels are displayed as supplied; generic retailer listings are labeled “See retailer for formats.” The Friend You Keep stores the same URL in Amazon-IN and Paperback fields. The UI consolidates that destination and retains its supplied Paperback description; confirm that metadata before modifying the source. Other same-URL format assignments should also be confirmed, not inferred from a cover or retailer name.
3. **Author/compiler notes:** none of the 15 records has a note. Supply approved text where useful. The existing compiler credits for devotional works remain in place.
4. **Samples:** Offbeat Love is the only book with a supplied sample URL, https://off-beat-love.com/preview. The web inspection tool could not access it during this audit; delivery and ongoing availability were not independently confirmed. The existing supplied link is retained. Fourteen books have no sample URL and do not display a sample CTA. No free chapter delivery is promised.
5. **Themes and reader guidance:** four records have themes; eleven do not. Add approved themes or notes only where they help a reader choose.
6. **Category data:** the Interview Guide has a broad Fiction genre with a Career Development tag. The public Fiction group respects its specific nonfiction tag and includes it under Life & Growth. Bhagavad Gita and Me has Devotional genre plus Personal Growth/Career Development tags, so it can appear in both Spiritual and Life & Growth. Review source classifications separately; this phase did not rewrite them.

## Physical bookstores

Ten bookstore-photo rows resolve to eight named store/city listings. Bahrisons, Delhi and Jain Book Agency, Delhi each have two rows for different photographed books. They are consolidated while retaining both book names. Case and whitespace variations also consolidate. Distinct supplied branch text and different cities remain separate.

The source contains names, cities and photographs, but no dedicated branch, street address, country, contact, map URL or stock-verification date. Do not invent Khan Market or another branch to distinguish two photos. Obtain the following for each of the eight listings:

| Field | Required evidence |
|---|---|
| Store and branch | Author/store confirmation identifying the exact branch |
| City and country | Verified location |
| Address and map URL | Exact branch address and matching map location |
| Contact | Published phone or store website |
| Book and edition | Which title/language was stocked |
| Stock/date | Date checked; stock can change |

Current captions: Bookworm, Bangalore; Gangaram, Bangalore; Higginbotham's, Bangalore; Higginbotham's, Chennai; Odyssey, Chennai; VR Mall, Chennai; Bahrisons, Delhi; Jain Book Agency, Delhi. “VR Mall” should be clarified to the actual bookstore/branch before adding navigation or contact details.

The page says “Bookstore photographs” and “Photographed here,” and advises contacting the store before visiting. A photograph is not treated as live inventory. The same neutral wording replaces the previous “is now stocked” statement on book pages.

## Known baseline warnings

The content validator retains six source-data warnings (including the stored duplicate destination, missing SEO fields and duplicate bookstore rows). Its duplicated-URL message now correctly notes that the interface consolidates destinations. One legacy warning calls English Zero Account upcoming based on stored status; Phase 01's release-date rules correctly display it as published. No source rows were altered in this phase.
