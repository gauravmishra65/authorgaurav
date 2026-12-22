# Journal publication: 22 December 2026

Following review and revision of the two Journal drafts, the owner's publication instruction was executed at `2026-12-22T12:56:36.528655Z` (20:56 Singapore time). This is the actual database publication timestamp, not a scheduled or backdated date. The revisions are AI-assisted; no claim of exclusively human authorship or AI-detector certification is made.

| Article | Public URL | Database ID |
|---|---|---|
| Writing a Financial Thriller Without Losing the Human Story | https://authorgaurav.com/blog/financial-thriller-human-story/ | `4ecd38a7-69e7-4373-9670-35a40d644188` |
| What Makes a Friendship Last When Life Gets Busy? | https://authorgaurav.com/blog/friendship-when-life-gets-busy/ | `b89b497c-291e-4dee-a259-3234ef1d5549` |

The published bodies match the revised local articles. Editorial status, suggested-description labels and private review notes were excluded. Each article retains two relevant internal links and its existing related-book destination. Reading time is approximately four minutes. There are no emoji or decorative symbols in the article bodies.

The existing three articles were backed up before insertion and compared field by field afterwards; all remain unchanged. The Journal now contains five articles. No book records, subscriber records or newsletter delivery settings were changed.

## Recovery

Code baseline before publication: `51f447b7dc41fda0d907f89672f88900e840cda1`. Public data backup: [journal-before-publication-2026-12-22.json](../backups/journal-before-publication-2026-12-22.json). If publication must be reversed, remove only the two new rows identified by both ID and slug above, then rebuild and deploy so their static pages and sitemap entries are removed. Reverting Git alone does not undo the database insert. Do not restore the entire table over newer editorial work.

## Validation and deployment

Database readback confirmed exact article-field matches and unchanged earlier posts. Content validation checked 15 books and five articles with zero failures and six existing warnings. The production build passed and prerendered all 42 public routes. Built link validation and search metadata validation each passed across all 42 pages with zero failures and zero warnings.

Publication commit `8f599fe460cacd6c58e979f8e67d54568a70c14a` was pushed to `main` and `phase-04-06-reader-growth` without a force push. [GitHub Pages deployment 156](https://github.com/gauravmishra65/authorgaurav/actions/runs/51063703136) completed successfully. Its clean install, typecheck and lint passed, along with 66 unit tests, 271 browser tests and 15 production-page tests.

After deployment:

- Live SEO validation checked all 42 public pages with zero failures and zero warnings.
- Both new URLs returned HTTP 200 with their complete article bodies in the initial HTML. Their canonical URLs, BlogPosting metadata, actual publication timestamps and indexable robots settings were verified.
- Eight targeted checks passed: two raw-HTML checks and Journal/article checks at 390- and 1440-pixel widths. The rendered paragraphs match the approved articles, internal links work, there is one main heading per article, and no page errors or horizontal overflow were found.
- Mobile and desktop screenshots were captured after fonts loaded and scroll-triggered content appeared. The article layout and related-book links were inspected.
- IndexNow accepted the Journal index and both new article URLs with HTTP 200. This is a submission receipt, not proof of indexing.

Local verification evidence is in ignored `reports/journal-publication-built.json`, `reports/journal-publication-live.json` and `reports/journal-*.png`; the check script is in the workspace's `work/journal-publication-check.mjs`.

The newsletter and site-update drafts remain unsent and unpublished. Publication does not claim search-engine indexing or ranking.
