import type { Book } from '../data/books';
import type { FeaturedTestimonial } from './queries';
import { getBookStatus, getCurrentMarketingBook, getLatestPublishedBook, sortBooksByReleaseDate } from './releaseStatus';
import { excerpt } from './excerpt';

// Only display these selected sentences while the original review still contains them.
const selectedReviewExcerpts = [
  { name: 'Sunil Pradhan', book: 'Offbeat Love', text: "Lakshmi's conversation with Aunt Mira was one of the highlights of the book!!" },
  { name: 'Vikas', book: 'Offbeat Love', text: 'It’s amazing touching story. All the best for upcoming projects.' },
  { name: 'Anjali', book: 'A Journey of Grace', text: 'I could visualise the journey and the experience through your eyes.' },
];

export function getHomepageReviewExcerpt(review: FeaturedTestimonial): string | undefined {
  const quote = review.quote.replace(/\s+/g, ' ').trim();
  const selected = selectedReviewExcerpts.find(item => item.name === review.name.trim() && item.book === review.book && quote.includes(item.text));
  if (selected) return selected.text;
  if (/\*{3,}|\[spoiler\]|spoiler (alert|ahead)/i.test(quote)) return undefined;
  return quote ? excerpt(quote, 160) : undefined;
}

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
    if (!quote || !review.name.trim() || !review.source?.trim() || !getHomepageReviewExcerpt(review) || seen.has(quote)) return false;
    seen.add(quote);
    return true;
  }).slice(0, 3);
}
