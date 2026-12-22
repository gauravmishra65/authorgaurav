# Phase 04 — Reader Circle and media

22 December 2026. Baseline: Phase 03, `4c77762`. This uses Phase 04 of the agreed six-phase plan; older phase-7/phase-9 documents describe historical work.

## Changes

- Corrected the signup redirect: `/reader-circle/welcome/?interest=Romance`, rather than putting the slash inside the interest value. Old malformed links still resolve to their intended interest.
- Welcome recommendations fetch real books and sample URLs from the Book table. Removing a sample now removes it from book, Readers and welcome pages; invalid sample URLs are suppressed.
- Confirmed and duplicate signup responses are distinguished from an empty or unexpected successful HTTP response. Only confirmed new signups produce the conversion event. Empty email input receives feedback; success/duplicate messages have status semantics.
- Signup copy confirms the saved registration without claiming a chapter has been delivered. The backend integration can save a subscriber even when its optional email-provider sync is unavailable. No real signup was submitted and no delivery claim was inferred from a mock test.
- Added downloads for the existing approved short/medium/long biographies, the latest book's factual information and the existing Shadow Code announcement. The book information is generated from central book data.
- Media cover downloads identify title and language. Portrait dimensions are explicit; print-image enquiries use the media contact rather than promising an unavailable high-resolution asset. Author announcements are distinguished from independent coverage and availability text is suppressed if the referenced title lacks published status/purchase destinations.

## Content and delivery inventory

The public backup contains 15 books and 3 Journal articles. Only Offbeat Love supplies a sample URL (`https://off-beat-love.com/preview`). It is retained as supplied; the web-fetch service could not independently retrieve it during this run. Only Writing resources has a local welcome download, `public/resources/manuscript-formatting-checklist.txt`. No sample was invented for another interest. Existing biographies and interview topics were preserved; no awards, reviews or media appearances were added.

Email-provider configuration and actual inbox delivery remain operational checks requiring an authorized real subscriber test. Production subscriber records and backend configuration were not changed. No print-resolution portrait or new book excerpt was supplied.

## Verification

Typecheck and lint passed. Ten targeted browser tests passed: all five interests, duplicate/empty/unexpected responses, central sample removal, old interest URLs, media downloads and media enquiry routing. All signup requests were intercepted. The initial media test expected a guessed slug; it was corrected to the existing `bhaghwat-geeta-eng` slug and the suite passed. Broader regression/build checks follow in Phase 06.

Rollback: `Phase-04`, `rollback/phase-04`; public backup: `backups/phase-04-public-content-before.json`. Before screenshots are in the adjacent `phase-04-06-evidence/before` output directory.
