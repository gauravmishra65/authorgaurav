import { describe, expect, it } from 'vitest';
import type { Book } from '../data/books';
import type { FeaturedTestimonial } from './queries';
import { getHomepageBooks, getHomepageReviews } from './homepageSelection';

const now = new Date('2026-12-21T12:00:00Z');
const book = (slug: string, date?: string, featured = false): Book => ({
  id: slug, slug, title: slug, author: 'Author', tagline: '', synopsis: '', genre: 'Fiction', language: 'English',
  status: 'published', gradient: '', buyLinks: [], releaseDate: date, featured,
});
describe('Homepage book curation', () => {
  it('keeps the latest date separate from campaign priority, deduplicates and caps the selection', () => {
    const books = [book('campaign', '2026-01-01', true), book('offbeat-love', '2026-12-01'), book('journey-of-grace', '2026-05-01'), book('vishnu-sahasranama', '2026-06-21'), book('extra', '2026-02-01'), book('future', '2027-01-01'), book('unknown')];
    const result = getHomepageBooks(books, now);
    expect(result.map(item => item.slug)).toEqual(['offbeat-love', 'journey-of-grace', 'vishnu-sahasranama', 'extra']);
    expect(books[0].slug).toBe('campaign');
  });
  it('adapts when dates change without admitting upcoming or undated records', () => {
    expect(getHomepageBooks([book('future', '2027-01-01'), book('unknown'), book('invalid', '2026-02-30')], now)).toEqual([]);
    expect(getHomepageBooks([book('new', '2026-12-21'), book('old', '2025-01-01')], now).map(item => item.slug)).toEqual(['new', 'old']);
  });
  it('still identifies the latest when it is also featured', () => {
    const latest = book('latest', '2026-12-01', true);
    expect(getHomepageBooks([latest, latest], now)).toEqual([latest]);
  });
});
describe('Homepage reader proof', () => {
  const review = (quote: string, source = 'Amazon'): FeaturedTestimonial => ({ quote, source, name: 'Reader', book: 'A book' });
  it('omits untraceable entries, deduplicates whitespace variants, and selects at most three', () => {
    expect(getHomepageReviews([review('No source', ''), review('One review'), review(' One   review '), review('Two'), review('Three'), review('Four')]).map(item => item.quote)).toEqual(['One review', 'Two', 'Three']);
  });
  it('does not invent reviews for an empty or incomplete feed', () => {
    expect(getHomepageReviews([])).toEqual([]);
    expect(getHomepageReviews([{ ...review('Quote'), name: ' ' }, review(' ')] )).toEqual([]);
  });
});
