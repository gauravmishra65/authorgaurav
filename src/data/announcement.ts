import { getTranslationEdition, type Book } from './books';
import { getCurrentMarketingBook, getBookAvailabilityLabel } from '../lib/releaseStatus';

export interface Announcement {
  message: string;
  ctaLabel: string;
  ctaHref: string;
}

export function getBookAnnouncement(books: Book[]): Announcement | null {
  const spotlight = books.find(book => book.slug === 'bhaghwat-geeta-eng');
  if (spotlight) return {
    message: 'Bhagavad Gita',
    ctaLabel: 'Explore the Book',
    ctaHref: `/books/${spotlight.slug}/`,
  };
  const book = getCurrentMarketingBook(books);
  if (!book) return null;
  const translation = getTranslationEdition(book, books);
  const availability = getBookAvailabilityLabel(book);
  const languages = [book, ...(translation ? [translation] : [])]
    .filter(edition => getBookAvailabilityLabel(edition) === 'Available now')
    .map(edition => edition.language);
  return {
    message: availability === 'Available now'
      ? `${book.title} is available in ${[...new Set(languages)].join(' and ')}.`
      : `${book.title} — ${availability}.`,
    ctaLabel: 'Explore the Book',
    ctaHref: `/books/${book.slug}/`,
  };
}
