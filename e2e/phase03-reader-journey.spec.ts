import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
const dates: Record<string, string> = { 'offbeat-love':'2025-11-21', 'anootha-pyar':'2025-12-26', 'journey-of-grace':'2026-03-18', 'nirdosh-gangster':'2025-11-02', 'operation-reyes':'2027-03-22', 'the-letter-they-buried':'2027-04-24' };
const books = JSON.parse(readFileSync('backups/phase-01-books-before.json','utf8')).map((row: {slug:string;release_date:string|null})=>({...row,release_date:dates[row.slug]??row.release_date}));
const events: {event_name:string;properties:Record<string, unknown>}[] = [];

test.beforeEach(async ({page})=>{
  await page.clock.setFixedTime(new Date('2026-12-22T12:00:00Z'));
  await page.route('**/rest/v1/authorgaurav_books?*', route=>route.fulfill({json:books}));
  await page.route('**/rest/v1/authorgaurav_analytics_events', async route=>{
    events.push(route.request().postDataJSON());
    await route.fulfill({status:201,body:''});
  });
});

for (const width of [320,375,390,430,768,1024,1440,1920]) {
  test(`reader journey fits ${width}px`,async ({page})=>{
    await page.setViewportSize({width,height:1000});
    for (const path of ['/start-here/','/books/','/books/shadow-code-hindi/','/where-to-buy/?book=the-shadow-code']) {
      await page.goto(path);
      await expect(page.locator('main h1')).toHaveCount(1);
      if(path==='/start-here/') {
        await expect(page.getByRole('region',{name:'Choose a reading mood'}).locator('article')).toHaveCount(4);
        await expect(page.locator('[data-latest-book]')).toHaveCount(4);
      }
      if(path==='/books/' && width<768) await page.getByRole('button',{name:'Filters',exact:true}).click();
      if(path==='/books/') await expect(page.getByRole('group',{name:'Filter by interest'}).getByRole('button')).toHaveCount(7);
      if(path.includes('shadow-code-hindi')) await expect(page.getByText('Choose edition',{exact:true})).toBeVisible();
      if(path.startsWith('/where-to-buy')) await expect(page.locator('[data-purchase-book]')).toHaveCount(1);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      expect(await page.locator('main img').evaluateAll(images=>images.every(image=>{const rect=image.getBoundingClientRect();return rect.left>=0&&rect.right<=innerWidth;}))).toBe(true);
    }
  });
}

test('four mood paths retain book discovery and analytics',async ({page})=>{
  events.length=0;
  await page.goto('/start-here/');
  await expect(page.getByRole('heading',{name:'Where should you start?',exact:true})).toBeVisible();
  const path = page.getByRole('article',{name:'Suspense & Mystery'});
  const bookLink = path.getByRole('link',{name:'Explore the Thriller',exact:true});
  await bookLink.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/books\/the-shadow-code\/$/);
  await expect.poll(()=>events.map(event=>event.event_name)).toContain('start_here_book_click');
  expect(events.some(event=>event.event_name==='start_here_category' && event.properties.mood==='Suspense & Mystery')).toBe(true);
  expect(events.some(event=>event.event_name==='start_here_view')).toBe(true);
});

test('filters combine, survive refresh, support Back and handle same-page nav',async ({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/books/?category=Romance');
  const interests = page.getByRole('group',{name:'Filter by interest'});
  await expect(interests.getByRole('button',{name:'Love & Relationships',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('group',{name:'Filter by language'}).getByRole('button',{name:'Hindi',exact:true}).click();
  await expect(page).toHaveURL(/language=Hindi/);
  await expect(page.locator('main [role="status"]')).toHaveText('1 book · Love & Relationships · Hindi');
  await page.reload();
  await expect(page.getByRole('group',{name:'Filter by language'}).getByRole('button',{name:'Hindi'})).toHaveAttribute('aria-pressed','true');
  await interests.getByRole('button',{name:'Upcoming',exact:true}).click();
  await expect(page.getByText('No books match those filters',{exact:true})).toBeVisible();
  await page.goBack();
  await expect(interests.getByRole('button',{name:'Love & Relationships',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Clear filters',exact:true}).click();
  await expect(page).toHaveURL(/\/books\/$/);
  await expect(interests.getByRole('button',{name:'All',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('main [role="status"]')).toHaveText('15 books');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('header').getByRole('button',{name:'Books',exact:true}).click();
  await page.getByRole('link',{name:'Upcoming books',exact:true}).click();
  await expect(interests.getByRole('button',{name:'Upcoming',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('main [role="status"]')).toHaveText('2 books · Upcoming');
  await page.goto('/books/?category=Career%20Development');
  await expect(interests.getByRole('button',{name:'Life & Growth',exact:true})).toHaveAttribute('aria-pressed','true');
});

test('book details connect editions and carry the selected book into purchase discovery',async ({page})=>{
  await page.goto('/books/shadow-code-hindi/');
  await expect(page.locator('[data-testid="short-synopsis"]')).not.toBeEmpty();
  expect(await page.getByRole('button',{name:'Add a Testimonial',exact:true}).evaluate(button=>!!(document.querySelector('main h1')!.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await expect(page.locator('#reader-circle')).not.toContainText('आध्यात्मिक');
  await page.getByRole('link',{name:'English · Published',exact:true}).click();
  await expect(page).toHaveURL(/\/books\/the-shadow-code\/$/);
  await expect(page.locator('main h1')).toHaveText('Shadow Code');
  await page.getByRole('link',{name:"Where to buy Gaurav Mishra's books online and in bookstores",exact:true}).click();
  await expect(page).toHaveURL(/where-to-buy\/\?book=the-shadow-code/);
  await expect(page.getByLabel('Book and language edition')).toHaveValue('the-shadow-code');
  await expect(page.locator('[data-purchase-book]')).toHaveCount(1);
  await page.getByLabel('Book and language edition').selectOption('journey-of-grace');
  await expect(page.getByText('Retailer links for this edition have not yet been confirmed.',{exact:true})).toBeVisible();
  await expect(page.getByRole('list',{name:'Purchase options'})).toHaveCount(0);
});

test('bookstore locations consolidate evidence without inventing branch details',async ({page})=>{
  const sample=books.find((book:{slug:string})=>book.slug==='the-shadow-code');
  const photo={kind:'bookstore',image_src:sample.image_src,reader_name:null,sort_order:0,authorgaurav_books:{title:'Shadow Code'}};
  await page.route('**/rest/v1/authorgaurav_reader_photos?*',route=>route.fulfill({json:[{...photo,id:'1',caption:'Bahrisons, Delhi'},{...photo,id:'2',caption:' BAHRISONS , Delhi ',authorgaurav_books:{title:'Offbeat Love'}}]}));
  await page.goto('/where-to-buy/');
  await expect(page.locator('main figure')).toHaveCount(1);
  await expect(page.locator('main figure')).toContainText('Shadow Code; Offbeat Love');
  await expect(page.locator('main figure')).not.toContainText('Khan Market');
});

test('invalid optional links do not become sample or trailer buttons',async ({page})=>{
  await page.route('**/rest/v1/authorgaurav_books?*',route=>route.fulfill({json:books.map((book:{slug:string})=>book.slug==='the-shadow-code'?{...book,sample_url:'#',trailer_url:'javascript:alert(1)',book_website:'#'}:book)}));
  await page.goto('/books/the-shadow-code/');
  await expect(page.locator('main h1')).toHaveText('Shadow Code');
  await expect(page.getByRole('link',{name:/Read a Sample|Watch Trailer|Visit the Book Website/})).toHaveCount(0);
});

for (const book of books) {
  test(`honest purchase destinations for ${book.slug}`,async ({page})=>{
    await page.goto(`/books/${book.slug}/`);
    await expect(page.locator('main h1')).toBeVisible();
    const hrefs=await page.getByRole('list',{name:'Purchase options'}).locator('a').evaluateAll(links=>links.map(link=>link.getAttribute('href')!));
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.every(href=>/^https?:\/\//.test(href))).toBe(true);
    if(book.release_date>'2026-12-22') expect(hrefs).toEqual([]);
    await expect(page.locator('main a[href="#"], main a[href=""]')).toHaveCount(0);
  });
}
