import type { Book } from '../data/books';
import type { FeaturedTestimonial } from './queries';
import { getBookStatus, getCurrentMarketingBook, getLatestPublishedBook, sortBooksByReleaseDate } from './releaseStatus';

// Established About-page curation; dates and availability remain in the Book table.
const readingSpread = ['offbeat-love', 'journey-of-grace', 'vishnu-sahasranama'];

export function getHomepageBooks(books: Book[], now = new Date()): Book[] {
  const published = sortBooksByReleaseDate(books.filter(book => getBookStatus(book, [], now).isPublished));
  const featured = getCurrentMarketingBook(books);
  const candidates = [getLatestPublishedBook(published, now), ...readingSpread.map(slug => published.find(book => book.slug === slug)), ...published.filter(book => book.id !== featured?.id)];
  const selected = new Map<string, Book>();
  for (const book of candidates) {
    if (book && !selected.has(book.slug)) selected.set(book.slug, book);
    if (selected.size === 4) break;
  }
  return [...selected.values()];
}

/** Input is already filtered to author-verified, featured rows by the query. */
export function getHomepageReviews(reviews: FeaturedTestimonial[]): FeaturedTestimonial[] {
  const seen = new Set<string>();
  return reviews.filter(review => {
    const quote = review.quote.trim().replace(/\s+/g, ' ');
    if (!quote || !review.name.trim() || !review.source?.trim() || seen.has(quote)) return false;
    seen.add(quote);
    return true;
  }).slice(0, 3);
}
