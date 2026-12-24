import type { Book } from './books';
import { getCurrentMarketingBook, getLatestPublishedBook, getBookAvailabilityLabel } from '../lib/releaseStatus';

export interface Announcement {
  message: string;
  ctaLabel: string;
  ctaHref: string;
}

export function getBookAnnouncement(books: Book[]): Announcement | null {
  const latest = getLatestPublishedBook(books);
  const book = latest ?? getCurrentMarketingBook(books);
  if (!book) return null;
  return {
    message: latest ? 'Latest release' : getBookAvailabilityLabel(book),
    ctaLabel: book.title,
    ctaHref: `/books/${book.slug}/`,
  };
}
