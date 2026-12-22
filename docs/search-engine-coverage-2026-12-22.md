# Search-engine coverage record

Checked 22 December 2026 for https://authorgaurav.com/. India and Singapore have equal priority. A successful submission is a receipt; discovery is not the same as indexing, and indexing does not guarantee ranking.

## Completed actions and observed status

| Service | Status | Evidence / next step |
|---|---|---|
| Google Search Console | Existing domain property accessible; sitemap refresh submitted successfully. | Correct sitemap shows Success, submitted/read 22 December, 40 discovered pages. Live sitemap has 42; allow processing and inspect the two new Journal URLs after recrawl. |
| Bing Webmaster Tools | Existing site property accessible; sitemap refresh submitted. | Latest observed state: Processing; 40 discovered URLs, zero errors/warnings. Prior state was Success. Processing is not an indexing failure. |
| Brave Search | Homepage submitted through its official URL form. | UI displayed Submitted and Success. Its notice says changes may take up to three days to appear; that is not a guarantee of inclusion. [Official submission page](https://search.brave.com/submit-url). |
| IndexNow | Already configured on the deployed site. | Earlier Journal publication received HTTP 200 for the Journal index and two new articles; see the publication report. No repeat mass submission of unchanged URLs was made during this review. Notify relevant changed URLs after the new local changes are deployed. |
| Live crawlability | Validated. | All 42 sitemap pages pass the production SEO validator. Public robots.txt allows crawling and declares the sitemap. No universal-indexing claim is made. |

Google also has an erroneous `https://authorgaurav.com/sitemap.xmlau` entry showing Couldn't fetch and zero discovered pages. The correct sitemap works. Cleanup remains pending; no page-removal request was made.

## Coverage beyond Google and Bing

| Engine / discovery channel | Practical route | What is and is not established |
|---|---|---|
| Yahoo | Submit through Bing Webmaster Tools, as Yahoo instructs. | Bing submission route is established; Yahoo's individual index status was not verified. [Yahoo submission guidance](https://help.yahoo.com/kb/SLN2217.html?guccounter=1). |
| DuckDuckGo | Maintain Bing discovery and allow DuckDuckBot. | DuckDuckGo says traditional links are largely sourced from Bing alongside other sources. No separate successful listing receipt was obtained. [DuckDuckGo sources](https://duckduckgo.com/duckduckgo-help-pages/results/sources). |
| Yandex, Naver, Seznam.cz, Yep | Existing IndexNow notifications are shared among participants. | The notification route exists; separate accounts, per-engine crawl completion and rankings are not verified. [IndexNow FAQ](https://www.indexnow.org/faq). |
| Amazonbot / Internet Archive | Also appear in the current IndexNow participant registry. | They are discovery/archive recipients, not proof of placement in a general web-search results page. [Official participant registry](https://www.indexnow.org/searchengines.json). |
| Apple search experiences | Allow Applebot to crawl accessible public pages. | Current general robots rules allow crawling. Actual Apple crawling or inclusion was not observed. [Applebot documentation](https://support.apple.com/en-us/119829). |
| Brave | Submitted homepage; allow accessible content to be crawled. | Official UI confirmed receipt. Individual book pages were not separately confirmed indexed. [Brave crawler documentation](https://safe.search.brave.com/help/brave-search-crawler). |
| Baidu and other regional engines | Evaluate an official owner portal if a relevant audience justifies it. | No account or verified submission completed. These are lower priority for the present India/Singapore plan; no claim of exhaustive global coverage. |

Google recommends sitemaps for many URLs and URL Inspection for a few changed pages. Repeating requests does not accelerate crawling, and requests do not guarantee inclusion. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

## After publishing the prepared changes

1. Check the live catalogue, Media anchor, footer link and article headings on mobile and desktop.
2. Re-run live SEO checks. Keep only canonical public URLs in the sitemap.
3. Notify IndexNow of the changed public URLs once. Do not submit admin pages, fragments or unpublished previews.
4. Check Google/Bing page inspection for important book pages and new Journal pages. Record indexed/not-indexed reasons rather than treating a sitemap count as an index count.
5. Review query and country data after enough fresh data has accumulated. Correct genuine exclusions, canonical problems or crawl errors; avoid repeated blind submissions.

No bulk directory submission service, paid indexing service or account on an unrelated engine was used. During the initial review, only the Google/Bing sitemap refreshes and Brave homepage submission were carried out externally.

## Post-deployment update — 22 December 2026

The website changes were deployed in commit `500333f75134b0aa05538a75b1f99fc16d4890db` through [deployment 157](https://github.com/gauravmishra65/authorgaurav/actions/runs/51071350851). All 42 live pages passed SEO validation, and targeted mobile/desktop checks confirmed the updated catalogue, Media gallery and Journal typography. Because the footer link changed across the public site, all 42 canonical sitemap URLs were submitted once to IndexNow after deployment. The service returned HTTP 200. Indexing and ranking remain subject to each engine's processing.
