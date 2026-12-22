import type { Book } from '../data/books';

export const NEW_RELEASE_WINDOW_DAYS = 90;
// Date-only publication records change state at midnight UTC for every reader.
export function validReleaseDate(value: string | undefined): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function isRealRetailerUrl(value: string | undefined): value is string {
  try {
    const url = new URL(value ?? '');
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password &&
      !/(^|\.)(example\.(com|org|net)|localhost)$|\.(invalid|test)$/.test(url.hostname);
  } catch { return false; }
}
export function isReleased(releaseDate: string, now = new Date()): boolean {
  return validReleaseDate(releaseDate) && releaseDate <= now.toISOString().slice(0, 10);
}
export function formatReleaseDate(releaseDate: string): string {
  return validReleaseDate(releaseDate)
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(releaseDate + 'T00:00:00Z'))
    : 'Publication date to be confirmed';
}
type StatusBook = Pick<Book, 'releaseDate' | 'buyLinks'> & Partial<Pick<Book, 'id' | 'slug' | 'featured'>>;
export function getVerifiedPreorderOptions(book: StatusBook, now = new Date()) {
  return book.buyLinks.filter(link => link.kind === 'preorder' && isRealRetailerUrl(link.href) &&
    validReleaseDate(link.verifiedAt) && link.verifiedAt <= now.toISOString().slice(0, 10));
}
export function getBookStatus(book: StatusBook, books: Book[] = [], now = new Date()) {
  const hasDate = validReleaseDate(book.releaseDate);
  const isPublished = hasDate && isReleased(book.releaseDate!, now);
  const isUpcoming = hasDate && !isPublished;
  const isPreorder = isUpcoming && getVerifiedPreorderOptions(book, now).length > 0;
  const age = hasDate ? (Date.parse(now.toISOString().slice(0, 10) + 'T00:00:00Z') - Date.parse(book.releaseDate + 'T00:00:00Z')) / 86400000 : NaN;
  const latest = books.length ? getLatestPublishedBook(books, now) : undefined;
  return {
    isPublished, isUpcoming, isPreorder, isUnknown: !hasDate,
    isLatestRelease: Boolean(latest && latest.id === book.id),
    isNewRelease: isPublished && age < NEW_RELEASE_WINDOW_DAYS,
    isFeatured: Boolean(book.featured),
    publicLabel: isPublished ? 'Published' : isPreorder ? 'Pre-order' : isUpcoming ? 'Coming Soon' : 'Publication date to be confirmed',
  };
}
// Separate language editions are independent products; ties use slug, never marketing order.
export function getLatestPublishedBook(books: Book[], now = new Date()): Book | undefined {
  return books.filter(book => book.releaseDate && isReleased(book.releaseDate, now))
    .sort((a, b) => b.releaseDate!.localeCompare(a.releaseDate!) || a.slug.localeCompare(b.slug))[0];
}
export function getCurrentMarketingBook(books: Book[]): Book | undefined {
  return books.filter(book => book.featured).sort((a, b) => a.slug.localeCompare(b.slug))[0];
}
export const getFeaturedBook = getCurrentMarketingBook;
export function getBookAvailabilityLabel(book: Book, now = new Date()): string {
  const status = getBookStatus(book, [], now);
  const hasRetailer = [book.amazonInUrl, book.amazonUsUrl, book.kindleUrl, book.paperbackUrl, book.shopifyUrl, book.shopeeUrl, book.lazadaUrl, ...book.buyLinks.map(link => link.href)].some(isRealRetailerUrl);
  return status.isPublished && hasRetailer ? 'Available now' : status.publicLabel;
}
export function getBookBadge(book: Book, now = new Date()): string {
  const status = getBookStatus(book, [], now);
  return status.isNewRelease ? 'New Release' : status.isPublished ? '' : status.publicLabel;
}
export function sortBooksByReleaseDate(books: Book[]): Book[] {
  return [...books].sort((a, b) => (validReleaseDate(b.releaseDate) ? b.releaseDate : '').localeCompare(validReleaseDate(a.releaseDate) ? a.releaseDate : '') || a.slug.localeCompare(b.slug));
}
export function getBookSeoTitle(book: Book): string {
  const status = getBookStatus(book);
  const base = book.seoTitle && book.seoTitle.length <= 65 && !hasReleaseClaim(book.seoTitle) ? book.seoTitle : book.title + ' | ' + book.author;
  return base + (status.isUpcoming ? ' | ' + status.publicLabel : '');
}
const hasReleaseClaim = (text: string) => /\b(latest (book|release)|new release|current release|upcoming|coming soon|pre-?order|available now|now available)\b/i.test(text);
export function getBookSeoDescription(book: Book): string {
  const status = getBookStatus(book);
  let source = book.seoDescription && !hasReleaseClaim(book.seoDescription) ? book.seoDescription : book.tagline || book.synopsis;
  if (source.length < 70 && book.synopsis.length >= 70) source = book.synopsis;
  const prefix = status.isUpcoming ? status.publicLabel + '. ' : '';
  const text = source.replace(/\s+/g, ' ').trim();
  const limit = 165 - prefix.length;
  const excerpt = text.length <= limit ? text : text.slice(0, limit - 1).replace(/\s+\S*$/, '') + '…';
  return prefix + excerpt;
}
