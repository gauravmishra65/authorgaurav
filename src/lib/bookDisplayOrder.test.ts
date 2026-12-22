import { describe, expect, it } from 'vitest';
import type { Book } from '../data/books';
import { isValidDisplayOrder, sortBooksByDisplayOrder } from './bookDisplayOrder';
import { getLatestPublishedBook, getCurrentMarketingBook, getBookStatus } from './releaseStatus';
const book=(slug:string,sortOrder:number|undefined,releaseDate:string,featured=false):Book=>({id:slug,slug,title:slug,author:'Author',tagline:'',synopsis:'',genre:'Fiction',language:'English',status:'published',gradient:'',buyLinks:[],sortOrder,releaseDate,featured});
describe('catalogue display order',()=>{
  it('uses numeric order, including zero, without mutating the source',()=>{
    const rows=[book('ten',10,'2026-12-01'),book('two',2,'2026-01-01'),book('zero',0,'2025-01-01')];
    expect(sortBooksByDisplayOrder(rows).map(b=>b.slug)).toEqual(['zero','two','ten']);
    expect(rows.map(b=>b.slug)).toEqual(['ten','two','zero']);
  });
  it('resolves equal numbers by release date and slug, then places unnumbered books last',()=>{
    const rows=[book('missing',undefined,'2027-01-01'),book('old',3,'2025-01-01'),book('z',3,'2026-01-01'),book('a',3,'2026-01-01')];
    expect(sortBooksByDisplayOrder(rows).map(b=>b.slug)).toEqual(['a','z','old','missing']);
  });
  it('keeps latest release, upcoming status and featured selection independent',()=>{
    const upcoming=book('upcoming',0,'2027-01-15');const featured=book('featured',1,'2026-07-29',true);const latest=book('latest',99,'2026-11-20');
    const sorted=sortBooksByDisplayOrder([latest,featured,upcoming]);const now=new Date('2026-12-22T12:00:00Z');
    expect(getLatestPublishedBook(sorted,now)).toBe(latest);expect(getCurrentMarketingBook(sorted)).toBe(featured);expect(getBookStatus(upcoming,sorted,now).isUpcoming).toBe(true);
  });
  it('rejects fractional, negative, empty and out-of-range order values',()=>{
    for(const value of [-1,1.5,NaN,Infinity,undefined,null,'',2147483648])expect(isValidDisplayOrder(value)).toBe(false);
    expect(isValidDisplayOrder(0)).toBe(true);expect(isValidDisplayOrder(2147483647)).toBe(true);
  });
});
