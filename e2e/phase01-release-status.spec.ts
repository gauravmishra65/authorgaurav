import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Immutable database snapshot makes date/marketing regressions reproducible.
const rows = JSON.parse(readFileSync(resolve('backups/phase-01-books-before.json'), 'utf8')) as {
  id: string; slug: string; title: string; release_date: string | null; status: string;
  featured: boolean; tagline: string; seo_title: string | null; buy_links: { label: string; href: string; kind?: string; verifiedAt?: string }[];
}[];
// Phase 05 uses concise book/author titles when the original metadata is
// missing or too long. Keep explicit editorial expectations independent of
// the production title helper so release-status regressions still surface.
const revisedTitles: Record<string, string> = {
  'lalita-sahasranama': 'श्री ललितासहस्रनाम | गौरव मिश्रा',
  'vishnu-sahasranama': 'श्री विष्णु सहस्रनामः | गौरव मिश्रा',
  'the-shadow-code': 'Shadow Code | Gaurav Mishra',
  'interview-guide': 'The Complete Interview Success Guide - 2026 Edition | Gaurav Mishra',
  'the-zero-account': 'Zero Account | Gaurav Mishra',
  'journey-of-grace': 'A Journey of Grace | Gaurav Mishra',
  'nirdosh-gangster': 'निर्दोष गैंगस्टर | गौरव मिश्रा',
  'operation-reyes': 'Operation Reyes | Gaurav Mishra',
  'the-letter-they-buried': 'The Letter They Buried | Gaurav Mishra',
};
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-21T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: rows }));
});
for (const width of [390, 1440]) {
  test.describe(`release consistency at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    for (const row of rows) {
      test(`${row.slug}: status, metadata, structured data, and links`, async ({ page }) => {
        await page.goto(`/books/${row.slug}/`);
        await expect(page.locator('h1')).toHaveText(row.title);
        await expect(page.locator('h1')).toHaveCount(1);
        const main = page.locator('main');
        if (row.release_date && row.release_date <= '2026-12-21') {
          await expect(main.getByText('Coming Soon', { exact: true })).toHaveCount(0);
          await expect(main.getByText('Published', { exact: true })).toBeVisible();
        } else if (!row.release_date) {
          await expect(main.getByText('Publication date to be confirmed', { exact: true }).first()).toBeVisible();
          await expect(main.locator('a').filter({ hasText: /Buy Now|Pre-order/i })).toHaveCount(0);
        }
        const schema = await page.locator('script[type="application/ld+json"]').allTextContents();
        const book = schema.flatMap(text => JSON.parse(text)['@graph'] ?? []).find(item => item['@type'] === 'Book');
        expect(book.name).toBe(row.title);
        expect(book.datePublished).toBe(row.release_date ?? undefined);
        expect(JSON.stringify(book)).not.toContain('InStock');
        await expect(page).toHaveTitle(revisedTitles[row.slug] ?? row.seo_title!);
        await expect(main.locator('a[href="#"],a[href=""]')).toHaveCount(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        if (row.slug === 'zero-account-hindi') {
          await expect(main.getByText('“सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।”', { exact: true })).toBeVisible();
        }
      });
    }
    test('home and media agree on latest while the campaign stays separate', async ({ page }) => {
      await page.goto('/');
      const latest = page.locator('.home-hero').getByRole('article', { name: 'Bhagavad Gita and Me', exact: true });
      await expect(latest.getByRole('heading')).toHaveText('Bhagavad Gita and Me');
      await expect(latest.getByText('The latest release', { exact: true })).toBeVisible();
      await expect(page.locator('.home-hero-secondary')).toContainText('Shadow Code');
      const announcement = page.getByRole('region', { name: 'Site announcement' });
      await expect(announcement).toContainText('World Book Fair');
      await expect(announcement.getByRole('link')).toHaveAttribute('href', '/events/#world-book-fair-2027');
      await page.goto('/media/');
      await expect(page.getByRole('region', { name: 'Site announcement' })).toContainText('Bhagavad Gita');
      await expect(page.getByText('Latest Release', { exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Bhagavad Gita and Me', exact: true })).toBeVisible();
      await expect(page.getByText('Current Release', { exact: true })).toHaveCount(0);
    });
    for (const path of ['/books/', '/start-here/', '/news/', '/where-to-buy/']) {
      test(`${path} loads with an evergreen header and no placeholder links`, async ({ page }) => {
        await page.goto(path);
        await expect(page.locator('h1')).toHaveCount(1);
        if (width === 1440) await expect(page.locator('header').getByRole('link', { name: 'Reader Circle', exact: true }).first()).toHaveAttribute('href', '/reader-circle/');
        else {
          await page.getByRole('button', { name: /open menu/i }).click();
          await expect(page.getByRole('dialog').getByRole('link', { name: 'Join the Reader Circle', exact: true })).toHaveAttribute('href', '/reader-circle/');
        }
        await expect(page.locator('a[href="#"],a[href=""]')).toHaveCount(0);
      });
    }
  });
}
test('an injected future release ignores published status and unverified retailer links', async ({ page }) => {
  const future = rows.map(row => row.slug === 'the-shadow-code' ? { ...row, release_date: '2027-01-15', status: 'published' } : row);
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: future }));
  await page.goto('/books/the-shadow-code/');
  await expect(page.locator('main').getByText('Coming Soon', { exact: true }).first()).toBeVisible();
  await expect(page.locator('main a').filter({ hasText: /Buy Now|Buy on|Pre-order on|Amazon-IN|Amazon-US|Kindle|Paperback/ })).toHaveCount(0);
  await expect(page).toHaveTitle(/Coming Soon/);
});
