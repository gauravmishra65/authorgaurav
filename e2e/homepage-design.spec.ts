import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';

const books = JSON.parse(readFileSync('backups/phase-01-books-before.json', 'utf8'));
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-24T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: books }));
  await page.route('**/rest/v1/authorgaurav_analytics_events*', route => route.fulfill({ status: 201, body: '' }));
});

for (const width of [320, 768, 1024, 1199]) {
  test(`mobile menu traps focus, closes and restores scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open menu', exact: true });
    await toggle.click();
    const dialog = page.getByRole('dialog', { name: 'Site navigation' });
    const close = dialog.getByRole('button', { name: 'Close menu', exact: true });
    await expect(close).toBeFocused();
    await expect(dialog).toBeInViewport();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('link').last()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
    await toggle.click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(dialog).toBeHidden();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
  });
}

for (const width of [1200, 1440]) {
  test(`desktop disclosure supports keyboard dismissal and preserves destinations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const header = page.locator('header');
    const booksButton = header.getByRole('button', { name: 'Books', exact: true });
    await booksButton.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await expect(header.getByRole('link', { name: 'All books', exact: true })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(booksButton).toBeFocused();
    await expect(booksButton).toHaveAttribute('aria-expanded', 'false');
    await header.getByRole('button', { name: 'More', exact: true }).click();
    await expect(header.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
    await page.locator('h1').click();
    await expect(header.getByRole('button', { name: 'More', exact: true })).toHaveAttribute('aria-expanded', 'false');
    await booksButton.click();
    await header.getByRole('link', { name: 'All books', exact: true }).click();
    await expect(page).toHaveURL(/\/books\/$/);
    await expect(booksButton).toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('the introduction and catalogue link remain usable when no books are returned', async ({ page }) => {
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: [] }));
  await page.goto('/');
  await expect(page.locator('.home-hero-empty')).toHaveAttribute('aria-busy', 'false');
  await expect(page.locator('.home-hero').getByRole('link', { name: 'Explore the books', exact: true })).toHaveAttribute('href', '/books/');
  await expect(page.locator('.home-hero-secondary')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('an unavailable cover retains the title and working book link', async ({ page }) => {
  await page.route('**/images/book-covers/Bhagavad-ENG.webp', route => route.abort());
  await page.goto('/');
  const feature = page.getByRole('article', { name: 'Bhagavad Gita and Me', exact: true });
  await expect(feature.locator('.home-hero-cover-fallback')).toHaveText('Bhagavad Gita and Me');
  await expect(feature.getByRole('link', { name: 'Discover the book', exact: true })).toHaveAttribute('href', '/books/bhaghwat-geeta-eng/');
});
