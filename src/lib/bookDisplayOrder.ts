import type { Book } from '../data/books';
import { sortBooksByReleaseDate } from './releaseStatus';

export function isValidDisplayOrder(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 2147483647;
}

/** Catalogue placement only. Release status and latest-release selection use releaseDate. */
export function sortBooksByDisplayOrder(books: Book[]): Book[] {
  return sortBooksByReleaseDate(books).sort((a, b) => {
    const aOrder = isValidDisplayOrder(a.sortOrder) ? a.sortOrder : Infinity;
    const bOrder = isValidDisplayOrder(b.sortOrder) ? b.sortOrder : Infinity;
    return aOrder === bOrder ? 0 : aOrder - bOrder;
  });
}
