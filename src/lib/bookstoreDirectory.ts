import type { ReaderPhoto } from '../data/readerPhotos';

export interface BookstoreLocation {
  name: string;
  city?: string;
  photo: ReaderPhoto;
  books: string[];
}
const normalized = (text: string) => text.trim().replace(/\s+/g, ' ').toLocaleLowerCase('en');

/** Caption convention: store[, branch/area], city. Preserve supplied branch text. */
export function getBookstoreLocations(photos: ReaderPhoto[]): BookstoreLocation[] {
  const locations = new Map<string, BookstoreLocation>();
  for (const photo of photos) {
    if (photo.kind !== 'bookstore' || !photo.caption?.trim()) continue;
    const parts = photo.caption.split(',').map(part => part.trim()).filter(Boolean);
    const city = parts.length > 1 ? parts.pop() : undefined;
    const name = parts.join(', ');
    if (!name) continue;
    const key = `${normalized(city ?? '')}|${normalized(name)}`;
    const location = locations.get(key) ?? { name, city, photo, books: [] };
    if (photo.bookTitle && !location.books.includes(photo.bookTitle)) location.books.push(photo.bookTitle);
    locations.set(key, location);
  }
  return [...locations.values()].sort((a, b) => (a.city ?? '').localeCompare(b.city ?? '') || a.name.localeCompare(b.name));
}
