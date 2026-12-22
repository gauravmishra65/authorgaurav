# Phases 04–06 — approved release follow-up

22 December 2026. The owner approved pushing and deploying the tested website changes and a real Reader Circle email test. The owner requested to see the Journal drafts; no publication permission was given for those drafts.

## Approved book correction

Zero Account **English** now has release date **2027-01-15**, supplied by the owner. Its existing `upcoming` stored status is correct; the public site derives **Coming Soon** from the date. Only this edition's release-date field changed. The Hindi edition remains published with release date 2026-10-30.

Before mutation, both public book rows were saved to [the correction backup](../backups/phase-06-zero-account-before-approved-date.json). The update matched the exact English row ID, slug, language, prior date and status; one row was returned. A separate read verified both editions afterward. The release-status validator then checked all 15 books and returned **0 issues**. Content validation returned **0 failures, 6 existing warnings**.

To undo only this correction if explicitly requested, restore the English row's date to 2026-11-12 after verifying its current date is still 2027-01-15. Do not restore the entire book backup or touch the Hindi edition. A code rollback does not reverse this database edit.

## Real email test

The owner-approved address was tested through the deployed `newsletter-subscribe` endpoint at 12:37:45 UTC. The result was HTTP 200, `status=duplicate`, `providerStatus=skipped`. No new subscriber was created, because the address already existed. The deployed function's skipped branch corresponds to an absent `AUTHORGAURAV_BREVO_API_KEY`.

This confirms the delivery setup is missing; it does **not** confirm that an email was sent or received. The function currently synchronizes contacts to Brevo; actual welcome delivery also needs the provider's configured message/automation and unsubscribe behavior. The owner was asked whether an existing Brevo account is available. Do not substitute a Gmail message as evidence that Reader Circle delivery works.

## Journal review

- [Writing a Financial Thriller Without Losing the Human Story](journal-drafts/financial-thriller-human-story.md)
- [What Makes a Friendship Last When Life Gets Busy?](journal-drafts/friendship-when-life-gets-busy.md)

Both were opened for the owner's review. They remain unpublished, without fabricated publication dates. The newsletter draft remains unsent.

## Search-console cleanup

Google and Bing successfully discovered 40 sitemap URLs. The separate mistaken Google entry `sitemap.xmlau` still awaits explicit cleanup approval; the owner's book-date correction did not expressly address this separate action.

## Deployment

Deployment is authorized and will use the existing GitHub Pages workflow on `main`, which runs typecheck, lint, unit/browser tests, content checks, build, link/SEO validation and production-loading tests before publishing. No force push is permitted. Deployment outcome and live verification will be appended after completion.
