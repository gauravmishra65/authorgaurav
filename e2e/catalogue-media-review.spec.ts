import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const snapshot=JSON.parse(readFileSync('backups/phase-01-books-before.json','utf8')) as Record<string,unknown>[];
for(const width of [375,1440]){
 test.describe(`catalogue and media at ${width}px`,()=>{
  test.use({viewport:{width,height:1000}});
  test('catalogue follows numbered placement and keeps it after filtering',async({page})=>{
   const order=['shadow-code-hindi','offbeat-love','the-shadow-code','bhaghwat-geeta-eng'];
   const rows=order.map((slug,index)=>({...snapshot.find(b=>b.slug===slug),sort_order:index})).reverse();
   await page.route('**/rest/v1/authorgaurav_books?*',r=>r.fulfill({json:rows}));
   await page.goto('/books/');
   const titles=page.locator('main a.font-display');
   await expect(titles).toHaveText(['शैडो कोड','Offbeat Love','Shadow Code','Bhagavad Gita and Me']);
   if (width < 768) await page.getByRole('button',{name:'Filters',exact:true}).click();
   await page.getByRole('button',{name:'English',exact:true}).click();
   await expect(titles).toHaveText(['Offbeat Love','Shadow Code','Bhagavad Gita and Me']);
   await expect(page.locator('main a[href="https://zero-account.com/"]')).toHaveCount(1);
   await expect(page.locator('footer a[href="https://zero-account.com/"]')).toHaveCount(1);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  });
  test('bookstore photographs appear in Media and the book page links to them',async({page})=>{
   await page.route('**/rest/v1/authorgaurav_reader_photos?*',r=>r.fulfill({json:[
    {id:'store-one',image_src:'/images/author/GM-Photo.jpg',caption:'Store One, Delhi',kind:'bookstore',sort_order:1,authorgaurav_books:{title:'Shadow Code'}},
    {id:'store-two',image_src:'/images/author/GM-Photo.jpg',caption:'Store Two, Chennai',kind:'bookstore',sort_order:2,authorgaurav_books:{title:'शैडो कोड'}},
    {id:'reader',image_src:'/images/author/GM-Photo.jpg',caption:'Reader-only photo',kind:'reader',sort_order:3,authorgaurav_books:{title:'Shadow Code'}}
   ]}));
   await page.goto('/books/the-shadow-code/');
   await expect(page.getByRole('heading',{name:'On Shelves Across India'})).toHaveCount(0);
   await expect(page.getByRole('link',{name:'View bookstore photographs in Media'})).toHaveAttribute('href','/media/#bookstores');
   await page.getByRole('link',{name:'View bookstore photographs in Media'}).click();
   await expect(page).toHaveURL(/\/media\/#bookstores$/);
   await expect(page.getByRole('heading',{name:'On Shelves Across India'})).toBeVisible();
   await expect(page.getByRole('heading',{name:'On Shelves Across India'})).toBeInViewport();
   await expect(page.locator('#bookstores figure')).toHaveCount(2);
   await expect(page.locator('#bookstores')).not.toContainText('Reader-only photo');
   await expect(page.locator('#bookstores')).toContainText('Stock can change');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  });
  test('Journal subheadings are visually stronger than body text',async({page})=>{
   await page.goto('/blog/financial-thriller-human-story/');
   await expect(page.locator('.prose-literary h2')).toHaveCount(3);
   const sizes=await page.locator('.prose-literary').evaluate(el=>({heading:parseFloat(getComputedStyle(el.querySelector('h2')!).fontSize),body:parseFloat(getComputedStyle(el.querySelector('p')!).fontSize)}));
   expect(sizes.heading).toBeGreaterThan(sizes.body);expect(sizes.heading).toBeGreaterThanOrEqual(24);
  });
 });
}
