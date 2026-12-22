import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const snapshot = JSON.parse(readFileSync('backups/phase-04-public-content-before.json','utf8'));
test.beforeEach(async ({page}) => {
  await page.route('**/rest/v1/authorgaurav_analytics_events',route=>route.fulfill({status:201,body:''}));
});
test('Journal exposes original ISO date and article metadata',async ({page})=>{
  await page.route('**/rest/v1/authorgaurav_blog_posts?*',route=>route.fulfill({json:snapshot.blog_posts}));
  await page.goto('/blog/writing-love-across-two-worlds/?utm_source=google&utm_medium=cpc');
  await expect(page.locator('main h1')).toHaveText('Writing love across two worlds');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content','article');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://authorgaurav.com/blog/writing-love-across-two-worlds/');
  const dates=await page.locator('script[type="application/ld+json"]').evaluateAll(scripts=>scripts.flatMap(script=>{const data=JSON.parse(script.textContent!);return (data['@graph']??[data]).filter((node:Record<string,unknown>)=>node['@type']==='BlogPosting').map((node:Record<string,unknown>)=>node.datePublished);}));
  expect(dates).toEqual(['2026-04-28T00:00:00+00:00']);
});
test('thank-you page is noindex and navigation restores indexable metadata',async ({page})=>{
  await page.goto('/reader-circle/welcome/?interest=All%20updates');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex, follow');
  await page.getByRole('link',{name:'Visit the Journal',exact:true}).click();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','index, follow');
});
test('absolute book artwork URLs remain valid social image URLs',async ({page})=>{
  const image='https://authorgaurav.com/images/author/GM-Photo.jpg';
  await page.route('**/rest/v1/authorgaurav_books?*',route=>route.fulfill({json:snapshot.books.map((book:Record<string,unknown>)=>({...book,image_src:image}))}));
  await page.goto('/books/the-shadow-code/');
  await expect(page.locator('main h1')).toHaveText('Shadow Code');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',image);
});
