import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const { books } = JSON.parse(readFileSync('backups/phase-04-public-content-before.json', 'utf8'));

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-22T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: books }));
  await page.route('**/rest/v1/authorgaurav_analytics_events', route => route.fulfill({ status: 201, body: '' }));
});

for (const interest of ['Romance', 'Thrillers', 'Spiritual books', 'Writing resources', 'All updates']) {
  test(`signup preserves ${interest} and offers only available resources`, async ({ page }) => {
    let sent: Record<string, unknown> = {};
    await page.route('**/functions/v1/newsletter-subscribe', route => {
      sent = route.request().postDataJSON();
      return route.fulfill({ json: { status: 'subscribed', providerStatus: 'skipped' } });
    });
    await page.goto('/reader-circle/');
    const main = page.locator('main');
    await main.getByLabel('Email address', { exact: true }).fill('reader@example.test');
    await main.getByLabel('What do you love reading?').selectOption(interest);
    await main.getByRole('checkbox').check();
    await main.getByRole('button', { name: 'Join the Reader Circle', exact: true }).click();
    await expect(page).toHaveURL(`/reader-circle/welcome/?interest=${encodeURIComponent(interest)}`);
    expect(sent).toMatchObject({ interest, consent: true, source: 'reader-circle' });
    await expect(main.getByRole('link', { name: /Read a Sample from/ })).toHaveCount(interest === 'Romance' ? 1 : 0);
    await expect(main.getByRole('link', { name: /Download your/ })).toHaveCount(interest === 'Writing resources' ? 1 : 0);
    await expect(main).not.toContainText('Check your inbox');
  });
}

for (const response of [{ status: 'duplicate' }, {}, { error: 'unexpected' }]) {
  test(`signup does not convert an unconfirmed or duplicate response: ${JSON.stringify(response)}`, async ({ page }) => {
    const conversions: string[] = [];
    await page.route('**/rest/v1/authorgaurav_analytics_events', route => {
      conversions.push(route.request().postDataJSON().event_name);
      return route.fulfill({ status: 201, body: '' });
    });
    await page.route('**/functions/v1/newsletter-subscribe', route => route.fulfill({ json: response }));
    await page.goto('/reader-circle/');
    const main = page.locator('main');
    await main.getByLabel('Email address', { exact: true }).fill('reader@example.test');
    await main.getByRole('checkbox').check();
    await main.getByRole('button', { name: 'Join the Reader Circle', exact: true }).click();
    await expect(main.getByRole('status').or(main.getByRole('alert'))).toBeVisible();
    expect(conversions).not.toContain('newsletter_signup');
    await expect(page).toHaveURL('/reader-circle/');
  });
}

test('sample removal reaches both welcome and Readers pages, including old interest URLs', async ({ page }) => {
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: books.map((book: object) => ({ ...book, sample_url: '#' })) }));
  await page.goto('/reader-circle/welcome/?interest=Romance/');
  await expect(page.getByRole('heading', { name: 'Explore Offbeat Love' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Read a Sample/ })).toHaveCount(0);
  await page.goto('/readers/');
  await expect(page.locator('main h1')).toBeVisible();
  await expect(page.getByRole('link', { name: /Read a Sample/ })).toHaveCount(0);
});

test('media downloads contain the displayed biography and factual release information', async ({ page }) => {
  await page.goto('/media/');
  const bio = page.getByRole('link', { name: 'Download short biography' });
  await expect(bio).toHaveAttribute('download', 'gaurav-mishra-short-bio.txt');
  expect(decodeURIComponent((await bio.getAttribute('href'))!.split(',')[1])).toContain('Gaurav Mishra writes');
  await expect(page.getByRole('link', { name: 'Download book information' })).toHaveAttribute('download', 'bhaghwat-geeta-eng-book-information.txt');
  await expect(page.getByRole('link', { name: 'Download press release' })).toBeVisible();
  await expect(page.getByText('960 × 1440 pixels.', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'Contact for Media or Interview' }).click();
  await expect(page).toHaveURL(/type=media/);
});
