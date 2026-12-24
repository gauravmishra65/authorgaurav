import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync('backups/phase-01-books-before.json', 'utf8')).map((row: Record<string, unknown>, index: number) => ({ ...row, sort_order: index }));
test.beforeEach(async ({ page }) => {
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: [...rows].reverse() }));
  await page.route('**/rest/v1/authorgaurav_analytics_events*', route => route.fulfill({ status: 201, body: '' }));
});
for (const width of [375, 1440]) {
  test('larger bookshelf follows display order and both books are featured at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const collage = page.getByRole('region', { name: 'Book collection', exact: true });
    await expect(collage.locator('[data-book-slug]')).toHaveCount(rows.length);
    expect(await collage.locator('[data-book-slug]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-book-slug')))).toEqual(rows.map((row: {slug:string}) => row.slug));
    await expect(collage.getByRole('link')).toHaveCount(rows.length + 1);
    expect(await collage.locator('[data-book-slug] img').first().evaluate(el => el.getBoundingClientRect().width)).toBe(width < 768 ? 172 : 202);
    const featured = page.locator('.home-hero');
    await expect(featured.locator('.home-hero-secondary')).toContainText('Shadow Code');
    await expect(featured.getByRole('article', { name: 'Bhagavad Gita and Me', exact: true }).getByRole('link', { name: 'Discover the book', exact: true })).toHaveAttribute('href', '/books/bhaghwat-geeta-eng/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
test('covers move right to left, pause, resume and stop for keyboard browsing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const shelf = page.locator('#home-book-shelf');
  await shelf.scrollIntoViewIfNeeded();
  await expect.poll(() => shelf.evaluate(el => el.scrollLeft)).toBeGreaterThan(12);
  await page.getByRole('button', { name: 'Pause book scrolling', exact: true }).click();
  const paused = await shelf.evaluate(el => el.scrollLeft);
  await page.waitForTimeout(200);
  expect(await shelf.evaluate(el => el.scrollLeft)).toBe(paused);
  await page.getByRole('button', { name: 'Play book scrolling', exact: true }).click();
  // Revealing controls above the taller shelf can scroll the books off screen.
  // Autoplay resumes only when the shelf is visible to the reader.
  await shelf.scrollIntoViewIfNeeded();
  await expect.poll(() => shelf.evaluate(el => el.scrollLeft)).toBeGreaterThan(paused + 8);
  await shelf.focus();
  await expect(page.getByRole('button', { name: 'Play book scrolling' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('End');
  await expect(shelf.locator('[data-book-slug]').last()).toBeInViewport();
  await page.keyboard.press('Home');
  await expect(shelf.locator('[data-book-slug]').first()).toBeInViewport();
});
test('reduced-motion readers get a stationary, browsable shelf without loop copies', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const shelf = page.locator('#home-book-shelf');
  await shelf.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  expect(await shelf.evaluate(el => el.scrollLeft)).toBe(0);
  await expect(shelf.locator('.book-collage-copy').first()).toBeHidden();
  await expect(shelf.getByRole('link')).toHaveCount(rows.length);
  await page.getByRole('button', { name: 'Next books', exact: true }).click();
  expect(await shelf.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
});
