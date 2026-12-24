import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync('backups/phase-01-books-before.json', 'utf8'));
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-22T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: rows }));
});
for (const width of [375, 768, 1440]) {
  test('featured book and catalogue are easy to reach at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    await page.goto('/');
    const featured = page.locator('.home-hero');
    await expect(featured.getByRole('link', { name: 'Explore the books', exact: true })).toBeInViewport();
    await expect(featured.getByRole('article', { name: 'Bhagavad Gita and Me', exact: true })).toBeVisible();
    await expect(page.locator('header').getByRole('link', { name: 'Gaurav Mishra, home', exact: true })).toBeVisible();
    await page.goto('/books/');
    await expect(page.locator('main img').first()).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
test('mobile filters keep a visible selection after closing and reloading', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/books/');
  const toggle = page.getByRole('button', { name: 'Filters', exact: true });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.focus(); await page.keyboard.press('Enter');
  await page.getByRole('group', { name: 'Filter by language' }).getByRole('button', { name: 'Hindi' }).click();
  await page.getByRole('button', { name: 'Hide filters', exact: true }).click();
  await expect(page.locator('main [role="status"]')).toContainText('Hindi');
  await page.reload();
  await expect(page.locator('main [role="status"]')).toContainText('Hindi');
  await page.getByRole('button', { name: 'Clear filters', exact: true }).click();
  await expect(page).toHaveURL(/\/books\/$/);
});
test('compact purchase options expand by keyboard and countries never invent a link', async ({ page }) => {
  await page.goto('/books/the-shadow-code/');
  const summary = page.locator('main summary').filter({ hasText: 'More retailers' }).first();
  await expect(summary).toBeVisible();
  await expect(page.getByRole('list', { name: 'Additional purchase options' })).not.toBeVisible();
  await summary.focus(); await page.keyboard.press('Enter');
  await expect(page.getByRole('list', { name: 'Additional purchase options' })).toBeVisible();
  const filters = page.getByRole('group', { name: 'Shop by storefront' });
  await filters.getByRole('button', { name: 'Singapore', exact: true }).click();
  const links = await page.getByRole('list', { name: /Purchase options|Additional purchase options/ }).locator('a').evaluateAll(els => els.map(el => el.getAttribute('href')));
  if (links.length) expect(links.every(href => ['shopee.sg','sg.shp.ee','amazon.sg'].includes(new URL(href!).hostname.replace(/^www\./,'')))).toBe(true);
  else await expect(page.getByText('No Singapore storefront link has been supplied', { exact: false })).toBeVisible();
  await filters.getByRole('button', { name: 'All retailers', exact: true }).click();
  await expect(page.getByRole('list', { name: 'Purchase options', exact: true })).toBeVisible();
});
test('storefront choice survives refresh while the edition stays selected', async ({ page }) => {
  await page.goto('/where-to-buy/?book=the-shadow-code');
  await page.getByRole('group', { name: 'Shop by storefront' }).getByRole('button', { name: 'Singapore' }).click();
  await expect(page).toHaveURL(/book=the-shadow-code&market=Singapore/);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Singapore', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByLabel('Book and language edition')).toHaveValue('the-shadow-code');
});
test('Media section links reach useful resources', async ({ page }) => {
  await page.goto('/media/');
  await page.getByRole('navigation', { name: 'Media sections' }).getByRole('link', { name: 'Photos & covers' }).click();
  await expect(page.locator('#media-assets h2')).toBeInViewport();
  await page.getByRole('navigation', { name: 'Media sections' }).getByRole('link', { name: 'Media enquiries' }).click();
  await expect(page.locator('#media-contact h2')).toBeInViewport();
  await expect(page.getByText('No interviews published yet', { exact: true })).toHaveCount(0);
});
