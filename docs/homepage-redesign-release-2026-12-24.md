# Approved homepage release — 24 December 2026

This release applies the reviewed homepage design from Phases 1–4. The user approved publishing it before starting the separate Phase 5 and 6 work.

## Changes

- Book-led opening, latest-release selection, shared navigation and self-hosted editorial typography.
- Complete 15-book right-to-left shelf with larger covers, aligned titles, manual controls, keyboard support and reduced-motion behavior.
- Four reading paths, a real author portrait, concise authentic review excerpts and current journal entries.
- Reader Circle form and grouped homepage footer, preserving existing routes and the subscription endpoint.
- Test and prerender analytics requests are intercepted so release verification does not write reader traffic. Normal production event code remains enabled; the local design preview remains isolated.

No catalogue, review, newsletter or other database records are edited by this release. No email or marketing campaign is sent.

## Rollback

Previous live source: `c34294c2f907f3bce1556c3fde226f8344aad971`.
Rollback tag: `homepage-redesign-before-20261224`.

If rollback is required, revert the homepage release commit and publish that revert through the existing GitHub Pages workflow. Preserve any subsequent unrelated changes. Do not force-push main.

## Release checks

The release runs the existing type, lint, unit, browser, content, build, link, SEO and production-page loading checks. Evidence and the final live receipt are recorded outside the source checkout in `reports/homepage-release-2026-12-24/` in the parent workspace.

Phase 5's broader performance, real-device and measurement review and Phase 6's content/distribution programme remain separate follow-up work.
