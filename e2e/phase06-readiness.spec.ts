import { test, expect } from './fixtures';

test.beforeEach(async ({page})=>{
  await page.route('**/rest/v1/authorgaurav_analytics_events',route=>route.fulfill({status:201,body:''}));
});
for(const width of [320,375,390,430,768,1024,1440,1920]) {
  test(`reader, press and Journal pages fit ${width}px`,async ({page})=>{
    await page.setViewportSize({width,height:1000});
    for(const path of ['/reader-circle/','/media/','/blog/','/blog/vishnu-sahasranama-daily-life/']) {
      await page.goto(path);
      await expect(page.locator('main h1')).toHaveCount(1);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    }
  });
}

test('campaign and book attribution survive discovery and a retailer click',async ({page,context})=>{
  const events: {event_name:string;properties:Record<string,unknown>}[]=[];
  await page.route('**/rest/v1/authorgaurav_analytics_events',route=>{
    events.push(route.request().postDataJSON());
    return route.fulfill({status:201,body:''});
  });
  await context.route(/https:\/\/[^/]*amazon\.[^/]+\//,route=>route.fulfill({body:'Retailer navigation intercepted for testing.'}));
  await page.goto('/?utm_source=google&utm_medium=cpc&utm_campaign=shadow-code-en&utm_content=start-here');
  await page.locator('header').getByRole('link',{name:'Start here',exact:true}).click();
  await page.getByRole('article',{name:'Suspense & Mystery'}).getByRole('link',{name:'Explore the Thriller',exact:true}).click();
  await expect(page.locator('main h1')).toHaveText('Shadow Code');
  await page.getByRole('list',{name:'Purchase options'}).getByRole('link',{name:/Amazon/}).first().click();
  await expect.poll(()=>events.filter(event=>event.event_name==='retailer_click').length).toBe(1);
  expect(events.find(event=>event.event_name==='retailer_click')!.properties).toMatchObject({book:'the-shadow-code',utm_source:'google',utm_medium:'cpc',utm_campaign:'shadow-code-en',utm_content:'start-here'});
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://authorgaurav.com/books/the-shadow-code/');
});
