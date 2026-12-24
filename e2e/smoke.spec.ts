import { expect, test } from './fixtures';
import { routes, bookRoutes } from './routes';

// These three checks used to run on a hand-picked handful of routes each
// (home-only H1, home+books overflow, a 5-route href="#" loop) — different
// subsets for each check, so a page left out of one loop could regress
// silently. Now all three run across every real public route.
for (const route of routes) {
  test(`exactly one H1 on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForSelector('h1', { timeout: 10000 });
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test(`no href="#" anywhere on ${route}`, async ({ page }) => {
    await page.goto(route);
    const hrefs = await page.locator('a[href]').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    expect(hrefs.filter((h) => h === '#')).toEqual([]);
  });

  test(`no horizontal overflow at 320px width on ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(overflow).toBe(true);
  });
}

// Every sampled book page's canonical must be the trailing-slash form
// matching the sitemap convention (used to be checked on offbeat-love only).
for (const route of bookRoutes) {
  test(`canonical tag is the trailing-slash form matching the sitemap convention on ${route}`, async ({ page }) => {
    await page.goto(route);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href', { timeout: 10000 });
    expect(canonical).toBe(`https://authorgaurav.com${route}/`);
  });
}

test('an invalid URL reaches the branded 404 page, not a blank screen', async ({ page }) => {
  await page.goto('/this-route-does-not-exist-xyz');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('body')).not.toBeEmpty();
});

test('the contact form honeypot is hidden from the accessibility tree', async ({ page }) => {
  await page.goto('/contact');
  const honeypot = page.locator('#company');
  await expect(honeypot).toBeAttached();
  // aria-hidden lives on the wrapping div, not the input itself — walk up
  // and confirm the whole subtree is hidden from assistive tech.
  const hiddenFromAT = await honeypot.evaluate((el) => {
    let node: Element | null = el;
    while (node) {
      if (node.getAttribute('aria-hidden') === 'true') return true;
      node = node.parentElement;
    }
    return false;
  });
  expect(hiddenFromAT).toBe(true);
});

test('contact form shows a validation error on empty submit, never silently fails', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: /send/i }).click();
  await expect(page.getByRole('alert').first()).toBeVisible();
});

test('Shadow Code purchase links are real https, open in a new tab, and never expose the opener', async ({ page }) => {
  await page.goto('/books/the-shadow-code');
  const buyLinks = page.locator('a[target="_blank"]').filter({ hasText: /Amazon|Kindle|Paperback|Notionpress/i });
  await expect(buyLinks.first()).toBeVisible();
  const count = await buyLinks.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const link = buyLinks.nth(i);
    await expect(link).toHaveAttribute('href', /^https:\/\//);
    const rel = await link.getAttribute('rel');
    expect(rel).toContain('noopener');
  }
});

test('A Journey of Grace shows zero purchase links (no real retailer link exists yet — never a fake one)', async ({ page }) => {
  await page.goto('/books/journey-of-grace');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A Journey of Grace');
  const buyLinks = page.locator('a').filter({ hasText: /Amazon|Kindle|Paperback|Buy Now/i });
  await expect(buyLinks).toHaveCount(0);
});

test('Zero Account English follows the Book table future date without a purchase claim', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-22T12:00:00Z'));
  const responsePromise = page.waitForResponse(response => response.url().includes('/rest/v1/authorgaurav_books?') && response.ok());
  await page.goto('/books/the-zero-account');
  const rows = await (await responsePromise).json();
  const book = rows.find((row: { slug: string }) => row.slug === 'the-zero-account');
  expect(book.release_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(book.release_date > '2026-12-22').toBe(true);
  const releaseDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(book.release_date + 'T00:00:00Z'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Zero Account');
  await expect(page.getByText('Coming Soon', { exact: true }).first()).toBeVisible();
  await expect(page.locator('main').getByText(releaseDate, { exact: true }).first()).toBeVisible();
  await expect(page).toHaveTitle(/Coming Soon/);
  await expect(page.locator('main a').filter({ hasText: /Buy Now|Pre-order/i })).toHaveCount(0);
});

test('the header provides an evergreen Reader Circle CTA', async ({ page }) => {
  await page.goto('/');
  const headerCta = page.locator('header').getByRole('link', { name: 'Reader Circle', exact: true }).first();
  await expect(headerCta).toHaveAttribute('href', '/reader-circle/');
});

test('a Hindi book page renders with lang="hi" on the document', async ({ page }) => {
  await page.goto('/books/vishnu-sahasranama');
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi', { timeout: 10000 });
});

test('mobile nav drawer opens as an accessible dialog and closes via its close button', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const dialog = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Close menu' }).click();
  await expect(dialog).not.toBeVisible();
});

test('every mobile nav drawer link is actually reachable, not clipped past a scroll-locked overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const dialog = page.getByRole('dialog', { name: 'Site navigation' });
  // The last secondary link is the one most likely to be clipped off by a
  // fixed-height panel as more links get added to the "More" group. Scroll
  // the panel itself (not the page — background scroll is locked while the
  // drawer is open) to its end, then confirm the link is actually rendered
  // on screen there, not just present in the DOM past the clipped edge.
  const contactLink = dialog.getByRole('link', { name: 'Contact' });
  await dialog.evaluate((el) => { el.scrollTop = el.scrollHeight; });
  await expect(contactLink).toBeInViewport();
});

test('sitemap.xml is served directly with a 200 and XML content', async ({ request }) => {
  const res = await request.get('/sitemap.xml');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('<urlset');
  expect(body).toContain('https://authorgaurav.com/');
});

test('newsletter form shows a client-side error for an invalid email, without submitting to the server', async ({ page }) => {
  await page.goto('/');
  const requests: string[] = [];
  page.on('request', (req) => { if (req.url().includes('newsletter-subscribe')) requests.push(req.url()); });

  await page.getByLabel('Email address').last().fill('not-an-email');
  await page.getByRole('checkbox').last().check();
  await page.getByRole('button', { name: 'Join the Reader Circle', exact: true }).click();

  await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
  expect(requests).toEqual([]);
});

test('Offbeat Love discussion guide has a real, working download link on the Book Clubs page', async ({ page }) => {
  await page.goto('/book-clubs');
  const link = page.getByRole('link', { name: /download these questions/i });
  await expect(link).toHaveAttribute('href', '/resources/book-club-questions-offbeat-love.txt');
  const res = await page.request.get('/resources/book-club-questions-offbeat-love.txt');
  expect(res.status()).toBe(200);
});
