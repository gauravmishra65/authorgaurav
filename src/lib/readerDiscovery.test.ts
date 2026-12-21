import { describe, expect, it } from 'vitest';
import type { Book } from '../data/books';
import { getAmazonLinks, getBuyOptions, getPurchaseOptions, getTranslationEdition } from '../data/books';
import { readerPaths, matchesReaderGroup, getPathRecommendation, resolveReaderGroup } from './readerDiscovery';
import { purchaseDetails } from './purchaseLinks';
import { getBookstoreLocations } from './bookstoreDirectory';

const now = new Date('2026-12-22T12:00:00Z');
const book = (overrides: Partial<Book> = {}): Book => ({ id: '1', slug: 'book', title: 'Book', author: 'Author', tagline: '', synopsis: '', genre: 'Fiction', language: 'English', status: 'published', gradient: '', buyLinks: [], releaseDate: '2026-01-01', ...overrides });

describe('Reader discovery', () => {
  it('resolves legacy category links into the shared reading groups', () => {
    expect(resolveReaderGroup('Thriller')).toBe('Thrillers');
    expect(resolveReaderGroup('Romance')).toBe('Love & Relationships');
    expect(resolveReaderGroup('Career Development')).toBe('Life & Growth');
    expect(resolveReaderGroup('missing')).toBe('All');
  });
  it('uses specific tags without misclassifying practical nonfiction as fiction', () => {
    const career = book({ categories: ['Career Development'] });
    expect(matchesReaderGroup(career, 'Life & Growth')).toBe(true);
    expect(matchesReaderGroup(career, 'Fiction')).toBe(false);
    expect(matchesReaderGroup(book({ categories: ['Thriller'] }), 'Fiction')).toBe(true);
    expect(matchesReaderGroup(book({ genre: 'Devotional', categories: ['Personal Growth'] }), 'Spiritual')).toBe(true);
  });
  it('keeps upcoming classification date-based', () => {
    expect(matchesReaderGroup(book({ status: 'upcoming' }), 'Upcoming', now)).toBe(false);
    expect(matchesReaderGroup(book({ releaseDate: '2027-01-01' }), 'Upcoming', now)).toBe(true);
    expect(matchesReaderGroup(book({ releaseDate: undefined }), 'Upcoming', now)).toBe(false);
  });
  it('prefers a published recommendation when the curated book is unavailable', () => {
    const future = book({ slug: 'the-shadow-code', categories: ['Thriller'], releaseDate: '2027-01-01' });
    const released = book({ id: '2', slug: 'released', categories: ['Thriller'] });
    expect(getPathRecommendation([future, released], readerPaths[0], now)).toBe(released);
    expect(getPathRecommendation([future], readerPaths[0], now)).toBe(future);
    expect(getPathRecommendation([released], readerPaths[1], now)).toBeUndefined();
  });
});

describe('Purchase destinations', () => {
  it('deduplicates repeated URLs across fields while preserving distinct formats and storefronts', () => {
    const title = book({ amazonInUrl: 'https://www.amazon.in/dp/PAPER', paperbackUrl: 'https://www.amazon.in/dp/PAPER', kindleUrl: 'https://www.amazon.in/dp/EBOOK', amazonUsUrl: 'https://www.amazon.com/dp/PAPER', buyLinks: [{label:'Other',href:'https://www.amazon.in/dp/PAPER'}] });
    const options = getBuyOptions(title);
    expect(options).toHaveLength(3);
    expect(purchaseDetails(title, options[0])).toEqual({ format: 'Paperback', marketplace: 'India' });
    expect(purchaseDetails(title, options[2])).toEqual({ format: 'Kindle', marketplace: 'India' });
  });
  it('rejects unsafe or placeholder links and recovers valid legacy values', () => {
    expect(getAmazonLinks({ amazonInUrl: '#', buyLinks: [{label:'Amazon',href:'https://www.amazon.in/dp/REAL'}] })).toHaveLength(1);
    expect(getBuyOptions(book({kindleUrl:'#',buyLinks:[{label:'Kindle',href:'https://www.amazon.in/dp/EBOOK'},{label:'Bad',href:'javascript:alert(1)'},{label:'Empty',href:''}]}))).toHaveLength(1);
  });
  it('never makes future or undated books purchasable without verified preorders', () => {
    const options = { amazonInUrl: 'https://www.amazon.in/dp/BOOK' };
    expect(getPurchaseOptions(book({ ...options, releaseDate:'2999-01-01' }))).toEqual([]);
    expect(getPurchaseOptions(book({ ...options, releaseDate:undefined }))).toEqual([]);
  });
  it('does not infer formats or a country for unknown storefronts', () => {
    expect(purchaseDetails(book(), {label:'Publisher',href:'https://publisher.example/book'})).toEqual({format:'See retailer for formats',marketplace:undefined});
  });
  it('connects known translation pairs in both directions', () => {
    const english = book({slug:'the-shadow-code'}), hindi = book({id:'2',slug:'shadow-code-hindi',language:'Hindi'});
    expect(getTranslationEdition(english,[english,hindi])).toBe(hindi);
    expect(getTranslationEdition(hindi,[english,hindi])).toBe(english);
    expect(getTranslationEdition(book(),[english,hindi])).toBeUndefined();
  });
});

describe('Bookstore directory', () => {
  it('merges repeated locations and keeps their photographed books', () => {
    const locations = getBookstoreLocations([
      {id:'1',kind:'bookstore',imageSrc:'/one.jpg',caption:'Bahrisons, Delhi',bookTitle:'One'},
      {id:'2',kind:'bookstore',imageSrc:'/two.jpg',caption:' BAHRISONS ,  delhi ',bookTitle:'Two'},
      {id:'3',kind:'bookstore',imageSrc:'/three.jpg',caption:'Bahrisons, Khan Market, Delhi',bookTitle:'One'},
      {id:'4',kind:'bookstore',imageSrc:'/four.jpg',caption:'Bahrisons, Other City'},
    ]);
    expect(locations).toHaveLength(3);
    expect(locations.find(location=>location.name==='Bahrisons' && location.city==='Delhi')?.books).toEqual(['One','Two']);
    expect(locations.some(location=>location.name==='Bahrisons, Khan Market')).toBe(true);
  });
  it('does not invent addresses or locations from unlabeled or reader photos', () => {
    const locations = getBookstoreLocations([
      {id:'1',kind:'bookstore',imageSrc:'/one.jpg',caption:'Known Store'},
      {id:'2',kind:'bookstore',imageSrc:'/two.jpg'},
      {id:'3',kind:'reader',imageSrc:'/three.jpg',caption:'Reader, Delhi'},
    ]);
    expect(locations).toHaveLength(1);
    expect(locations[0].city).toBeUndefined();
  });
});
