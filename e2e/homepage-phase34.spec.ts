import { test, expect } from './fixtures';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const books = JSON.parse(readFileSync('backups/phase-01-books-before.json', 'utf8'));
const safeQuote = "Lakshmi's conversation with Aunt Mira was one of the highlights of the book!!";
const reviews = [
  { name: 'Sunil Pradhan', quote: `Finished. The fact that ***** was a villain was a surprise. ${safeQuote}`, source: 'Book , Amazon', authorgaurav_books: { title: 'Offbeat Love' } },
  { name: 'Vikas ', quote: 'It’s amazing touching story. All the best for upcoming projects. Love ❤️ to read more books from you.', source: 'Verified Reader', authorgaurav_books: { title: 'Offbeat Love' } },
  { name: 'Anjali ', quote: 'Sai Ram! Thank you for sharing this travel memoir. I could visualise the journey and the experience through your eyes.', source: 'Book, Amazon', authorgaurav_books: { title: 'A Journey of Grace' } },
];

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-24T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: books }));
  await page.route('**/rest/v1/authorgaurav_testimonials?*', route => route.fulfill({ json: reviews }));
  await page.route('**/rest/v1/authorgaurav_analytics_events*', route => route.fulfill({ status: 201, body: '' }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const width of [390, 1440]) {
  test(`complete homepage has aligned covers, full accessible titles and no automated accessibility violations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const shelf = page.locator('#home-book-shelf');
    await expect(shelf.locator('[data-book-slug]')).toHaveCount(15);
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll('img').forEach(img => img.loading = 'eager');
      await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
    });
    const measurements = await shelf.evaluate(el => {
      const cards = [...el.querySelectorAll<HTMLElement>('[data-book-slug]')];
      return {
        visible: el.clientWidth / (cards[0].offsetWidth + parseFloat(getComputedStyle(cards[0]).marginRight)),
        titleTop: cards.map(card => card.querySelector('.home-shelf-title')!.getBoundingClientRect().top),
        metaTop: cards.map(card => card.querySelector('.home-shelf-meta')!.getBoundingClientRect().top),
      };
    });
    expect(measurements.visible).toBeGreaterThan(width < 768 ? 1.5 : 4);
    expect(measurements.visible).toBeLessThanOrEqual(width < 768 ? 2 : 5);
    expect(new Set(measurements.titleTop).size).toBe(1);
    expect(new Set(measurements.metaTop).size).toBe(1);
    for (const book of books) {
      const card = shelf.locator(`[data-book-slug="${book.slug}"]`);
      await expect(card.getByRole('link')).toHaveAccessibleName(new RegExp(book.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      await expect(card.getByRole('link')).toHaveAttribute('href', `/books/${book.slug}/`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
  });
}

test('a single-book catalogue stays still and does not show repeated visual copies', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/rest/v1/authorgaurav_books?*', route => route.fulfill({ json: [books[0]] }));
  await page.goto('/');
  const shelf = page.locator('#home-book-shelf');
  await expect(shelf).toHaveAttribute('data-can-loop', 'false');
  await expect(shelf.getByRole('link')).toHaveCount(1);
  await expect(shelf.locator('.book-collage-copy')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Pause book scrolling' })).toBeHidden();
});

test('author portrait, review excerpts and journal destinations retain their real sources', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.home-author img')).toHaveAttribute('src', '/images/author/GM-Photo.jpg');
  await expect(page.getByRole('link', { name: 'Read my story', exact: true })).toHaveAttribute('href', '/about/');
  await expect(page.locator('.home-reviews blockquote')).toHaveText([
    safeQuote,
    'It’s amazing touching story. All the best for upcoming projects.',
    'I could visualise the journey and the experience through your eyes.',
  ]);
  await expect(page.locator('.home-reviews')).not.toContainText('*****');
  await expect(page.getByRole('link', { name: 'Read all reviews' })).toHaveAttribute('href', '/testimonials/');
  await expect(page.locator('.home-journal article')).toHaveCount(3);
  for (const article of await page.locator('.home-journal article').all()) {
    const href = await article.locator('h3 a').getAttribute('href');
    expect(href).toMatch(/^\/blog\/[^/]+\/$/);
    await expect(article.getByRole('link', { name: /^Read the story:/ })).toHaveAttribute('href', href!);
    await expect(article.locator('time')).toHaveAttribute('datetime', /\d{4}-\d{2}-\d{2}/);
  }
  for (const path of ['/books/', '/reader-circle/', '/readers/', '/book-clubs/', '/testimonials/', '/writing-resources/', '/interview-resources/', '/media/', '/contact/', '/events/', '/privacy-policy/', '/terms/', '/accessibility/']) {
    await expect(page.locator(`footer a[href="${path}"]`)).toBeVisible();
  }
});

for (const outcome of ['success', 'duplicate', 'error']) {
  test(`editorial newsletter preserves consent, reading interests and the ${outcome} response`, async ({ page }) => {
    let submitted: Record<string, unknown> | undefined;
    await page.route('**/functions/v1/newsletter-subscribe', route => {
      submitted = route.request().postDataJSON();
      return route.fulfill({ status: outcome === 'error' ? 429 : 200, json: outcome === 'error' ? { error: 'rate_limited' } : { status: outcome } });
    });
    await page.goto('/');
    const form = page.locator('.home-newsletter-form');
    const button = form.getByRole('button', { name: 'Join the Reader Circle', exact: true });
    await expect(button).toBeDisabled();
    await form.getByLabel('Name (optional)', { exact: true }).fill('Preview Reader');
    await form.getByLabel('What do you love reading?', { exact: true }).selectOption('Thrillers');
    await form.getByLabel('Email address', { exact: true }).fill('not-an-email');
    await form.getByRole('checkbox').check();
    await button.click();
    await expect(form.getByRole('alert')).toHaveText('Please enter a valid email address.');
    expect(submitted).toBeUndefined();
    await form.getByLabel('Email address', { exact: true }).fill('preview@example.test');
    await button.click();
    await expect.poll(() => submitted).toMatchObject({ name: 'Preview Reader', email: 'preview@example.test', interest: 'Thrillers', source: 'homepage-reader-circle', consent: true });
    if (outcome === 'error') {
      await expect(form.getByRole('alert')).toHaveText('You already signed up moments ago. Please wait a minute and try again.');
      await expect(button).toBeEnabled();
    } else {
      await expect(page.locator('.home-newsletter').getByRole('status')).toContainText(outcome === 'success' ? 'Your signup has been saved.' : 'already registered');
    }
  });
}
