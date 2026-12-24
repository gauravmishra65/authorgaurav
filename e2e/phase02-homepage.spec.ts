import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
const dates: Record<string, string> = {
  'offbeat-love': '2025-11-21', 'anootha-pyar': '2025-12-26', 'journey-of-grace': '2026-03-18',
  'nirdosh-gangster': '2025-11-02', 'operation-reyes': '2027-03-22', 'the-letter-they-buried': '2027-04-24',
};
const books = JSON.parse(readFileSync('backups/phase-01-books-before.json', 'utf8')).map((row: { slug: string; release_date: string | null }) => ({ ...row, release_date: dates[row.slug] ?? row.release_date }));

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-21T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: books }));
});

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test(`homepage hierarchy, unique content and fitting covers at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const shelf = page.getByRole('region', { name: 'Book collection', exact: true });
    await expect(shelf.locator('[data-book-slug]')).toHaveCount(books.length);
    await expect(page.locator('#selected-books-heading')).toHaveCount(0);
    await expect(page.getByRole('region', { name: 'Book collection', exact: true })).toHaveCount(1);
    await expect(shelf.getByRole('link', { name: 'View all books', exact: true })).toHaveAttribute('href', '/books/');
    await expect(page.getByRole('region', { name: 'After the last page.' }).locator('figure')).toHaveCount(3);
    await expect(page.locator('main h1, main h2')).toHaveText([
      'Many worlds.One curiousmind.', 'Bhagavad Gita and Me', 'Book Signing & Launch', 'Find your next world.',
      'What draws you in?', 'Curiosity doesn’tstay in one lane.', 'After the last page.', 'Between the books.', 'A letter,now and then.',
    ]);
    const appearance = page.getByRole('region', { name: 'Book Signing & Launch', exact: true });
    await expect(appearance).toContainText('16–18');
    await expect(appearance).toContainText('Notion Press & Pan India stalls');
    await expect(appearance.getByRole('link', { name: 'Plan your visit', exact: true })).toHaveAttribute('href', '/events/#world-book-fair-2027');
    const latest = page.getByRole('article', { name: 'Bhagavad Gita and Me', exact: true });
    await expect(latest.getByText('The latest release', { exact: true })).toBeVisible();
    await expect(page.locator('.home-hero-secondary')).toContainText('Shadow Code');
    await expect(page.locator('main [inert], main .carousel-track, main .carousel-track-ltr')).toHaveCount(0);
    const slugs = await shelf.locator('[data-book-slug]').evaluateAll(items => items.map(item => item.getAttribute('data-book-slug')));
    expect(new Set(slugs).size).toBe(books.length);
    const quotes = await page.locator('main blockquote').allTextContents();
    expect(new Set(quotes).size).toBe(quotes.length);
    await expect(page.locator('form')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator('main img').evaluateAll(images => images.every(image => {
      if (image.closest('.book-carousel')) return true;
      const rect = image.getBoundingClientRect();
      return rect.left >= 0 && rect.right <= innerWidth;
    }))).toBe(true);
    for (const path of ['/news/', '/about/', '/write-together-hub/', '/gaurav-jyotish/', '/where-to-buy/']) {
      await expect(page.locator(`footer a[href="${path}"]`).first()).toBeVisible();
    }
    await expect(page.getByRole('region', { name: 'Between the books.' }).locator('h3')).toHaveCount(3);
  });
}

test('the consolidated signup and reading paths remain keyboard-accessible', async ({ page }) => {
  await page.goto('/');
  const mood = page.getByRole('link', { name: 'Suspense & Mystery' });
  await mood.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/books\/\?category=Thriller/);
  await expect(page.locator('footer #foot-email')).toBeVisible();
  await page.goto('/');
  const footerLink = page.locator('footer').getByRole('link', { name: 'Join the Reader Circle', exact: true });
  await footerLink.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/reader-circle\/$/);
  await expect(page.locator('main input[type="email"]')).toBeVisible();
});

test('signup still uses the existing endpoint and homepage source without a live submission', async ({ page }) => {
  let submitted: Record<string, unknown> | undefined;
  await page.route('**/functions/v1/newsletter-subscribe', async route => {
    submitted = route.request().postDataJSON();
    await route.fulfill({ json: { status: 'success' } });
  });
  await page.goto('/');
  await page.getByLabel('Email address').fill('phase02@example.test');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Join the Reader Circle', exact: true }).click();
  await expect.poll(() => submitted?.source).toBe('homepage-reader-circle');
  expect(submitted?.email).toBe('phase02@example.test');
  expect(submitted?.consent).toBe(true);
});


test('a newly released book replaces the previous latest release without restoring the duplicate shelf', async ({ page }) => {
  const updated = books.map((row: { slug: string; release_date: string | null }) => row.slug === 'offbeat-love' ? { ...row, release_date: '2026-12-20' } : row);
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: updated }));
  await page.goto('/');
  const featured = page.locator('.home-hero');
  await expect(featured.getByRole('article', { name: 'Offbeat Love', exact: true }).getByText('The latest release', { exact: true })).toBeVisible();
  await expect(featured.locator('.home-hero-secondary')).toContainText('Shadow Code');
  await expect(page.locator('#selected-books-heading')).toHaveCount(0);
});
