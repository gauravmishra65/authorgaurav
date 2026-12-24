import { afterEach, describe, it, expect } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { Book } from '../data/books';
import { getPurchaseOptions } from '../data/books';
import { getBookStatus, getLatestPublishedBook, getCurrentMarketingBook, formatReleaseDate, getBookAvailabilityLabel, getBookSeoTitle, getBookSeoDescription, sortBooksByReleaseDate } from './releaseStatus';
import { normalizeBookText, ZERO_ACCOUNT_HINDI_QUOTE } from './bookText';
import { getBookAnnouncement } from '../data/announcement';
import { buildBookStructuredData } from '../components/BookStructuredData';
import BookCard from '../components/BookCard';
import ReleaseDetails from '../components/ReleaseDetails';

const now = new Date('2026-12-21T12:00:00Z');
afterEach(cleanup);
const book = (overrides: Partial<Book> = {}): Book => ({
  id: 'one', slug: 'one', title: 'One', author: 'Author', tagline: 'A book.', synopsis: 'A story.',
  genre: 'Fiction', language: 'English', status: 'published', gradient: '', buyLinks: [],
  releaseDate: '2026-09-30', ...overrides,
});
describe('Release date is the public source of truth', () => {
  it('ignores stale stored status and marketing placement when selecting the latest', () => {
    const older = book({ featured: true });
    const latest = book({ id: 'two', slug: 'two', releaseDate: '2026-11-20', status: 'upcoming' });
    const future = book({ releaseDate: '2027-01-01' });
    const books = [future, older, latest];
    expect(getLatestPublishedBook(books, now)).toBe(latest);
    expect(getCurrentMarketingBook(books)).toBe(older);
    expect(getBookStatus(latest, books, now).isLatestRelease).toBe(true);
    expect(getBookStatus(older, books, now).isLatestRelease).toBe(false);
    expect(getBookStatus(future, books, now).publicLabel).toBe('Coming Soon');
  });
  it('does not choose a marketing book when none is marked', () => {
    expect(getCurrentMarketingBook([book()])).toBeUndefined();
  });
  it.each([undefined, '', '2026-02-30', 'not-a-date', '2026-9-1'])('does not invent publication facts for %s', date => {
    const item = book({ releaseDate: date });
    expect(getBookStatus(item, [], now).isUnknown).toBe(true);
    expect(getBookStatus(item, [], now).isPublished).toBe(false);
    expect(getLatestPublishedBook([item], now)).toBeUndefined();
  });
  it('handles release day at UTC midnight independent of reader time zone', () => {
    const item = book({ releaseDate: '2026-12-21' });
    expect(getBookStatus(item, [], new Date('2026-12-20T23:59:59Z')).isUpcoming).toBe(true);
    expect(getBookStatus(item, [], new Date('2026-12-21T00:00:00Z')).isPublished).toBe(true);
  });
  it('expires New Release at 90 days', () => {
    expect(getBookStatus(book({ releaseDate: '2026-09-23' }), [], now).isNewRelease).toBe(true);
    expect(getBookStatus(book({ releaseDate: '2026-09-22' }), [], now).isNewRelease).toBe(false);
  });
  it('orders edition products deterministically without mutating the input', () => {
    const english = book({ slug: 'english', releaseDate: '2026-10-30' });
    const hindi = book({ slug: 'hindi', releaseDate: '2026-11-01' });
    const undated = book({ slug: 'undated', releaseDate: undefined });
    const input = [undated, english, hindi];
    expect(sortBooksByReleaseDate(input)).toEqual([hindi, english, undated]);
    expect(input[0]).toBe(undated);
    expect(getLatestPublishedBook(input, now)).toBe(hindi);
  });
  it('formats a database date without modifying it', () => {
    expect(formatReleaseDate('2026-09-18')).toBe('18 September 2026');
  });
});
describe('Purchase and pre-order claims require evidence', () => {
  const future = book({ releaseDate: '2099-01-01', status: 'preorder', kindleUrl: 'https://www.amazon.in/dp/EXAMPLE' });
  it('does not treat an ordinary retailer link or stored preorder label as verification', () => {
    expect(getBookStatus(future, [], now).publicLabel).toBe('Coming Soon');
    expect(getPurchaseOptions(future)).toEqual([]);
  });
  it.each(['#', '', 'javascript:alert(1)', 'https://example.com/book'])('rejects an invalid pre-order destination %s', href => {
    expect(getBookStatus({ ...future, buyLinks: [{ label: 'Store', href, kind: 'preorder', verifiedAt: '2026-12-20' }] }, [], now).isPreorder).toBe(false);
  });
  it('requires a verification record, and uses only the verified link', () => {
    const link = { label: 'Publisher', href: 'https://notionpress.com/in/read/book', kind: 'preorder' as const, verifiedAt: '2026-12-20' };
    const item = { ...future, buyLinks: [link] };
    expect(getBookStatus(item, [], now).publicLabel).toBe('Pre-order');
    expect(getPurchaseOptions(item)).toEqual([{ label: 'Pre-order on Publisher', href: link.href }]);
    expect(getBookStatus({ ...item, releaseDate: '2026-12-01' }, [], now).isPreorder).toBe(false);
  });
  it('does not claim availability from a past date alone', () => {
    expect(getBookAvailabilityLabel(book(), now)).toBe('Published');
    expect(getBookAvailabilityLabel(book({ kindleUrl: '#' }), now)).toBe('Published');
  });
  it('announces the latest published title instead of an older featured campaign', () => {
    const announcement = getBookAnnouncement([
      book({ featured: true, releaseDate: '2020-01-01' }),
      book({ id: 'two', slug: 'two', title: 'Two', releaseDate: '2026-01-01' }),
    ]);
    expect(announcement?.message).toBe('Latest release');
    expect(announcement?.ctaLabel).toBe('Two');
    expect(announcement?.ctaHref).toBe('/books/two/');
  });
});
describe('Rendered release consistency', () => {
  it('never renders a purchase link or available label for a future book with an unverified URL', () => {
    render(<MemoryRouter><BookCard book={book({ releaseDate: '2099-01-01', kindleUrl: 'https://www.amazon.in/dp/BOOK' })} source="test" showRetailerButtons /></MemoryRouter>);
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Kindle|Buy Now|Pre-order/ })).not.toBeInTheDocument();
  });
  it('does not render Coming Soon for a past book with no formats', () => {
    render(<ReleaseDetails book={book({ releaseDate: '2020-01-01', status: 'upcoming' })} />);
    expect(screen.getByText('Published')).toBeInTheDocument();
    expect(screen.getByText('1 January 2020')).toBeInTheDocument();
    expect(screen.queryByText('Coming Soon')).not.toBeInTheDocument();
    expect(screen.getByText('Retailer availability has not been confirmed.')).toBeInTheDocument();
  });
  it('uses the actual date and never invents stock in JSON-LD', () => {
    const item = book({ releaseDate: '2099-01-01' });
    const schema = JSON.stringify(buildBookStructuredData(item));
    expect(schema).toContain('2099-01-01');
    expect(schema).not.toMatch(/InStock|offers/);
    expect(getBookSeoTitle(item)).toContain('Coming Soon');
    expect(JSON.stringify(buildBookStructuredData(book({ releaseDate: undefined })))).not.toContain('datePublished');
  });
  it('preserves editorial SEO and replaces stale availability claims', () => {
    expect(getBookSeoTitle(book({ seoTitle: 'An approved editorial title' }))).toBe('An approved editorial title');
    const item = book({ releaseDate: '2099-01-01', seoTitle: 'One | Now Available', seoDescription: 'Buy this new release now.' });
    expect(getBookSeoTitle(item)).toBe('One | Author | Coming Soon');
    expect(getBookSeoDescription(item)).toBe('Coming Soon. A book.');
  });
  it('corrects the malformed Hindi quotation centrally and preserves unrelated copy', () => {
    expect(normalizeBookText('\\"सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।\\")')).toBe(ZERO_ACCOUNT_HINDI_QUOTE);
    expect(normalizeBookText(ZERO_ACCOUNT_HINDI_QUOTE)).toBe(ZERO_ACCOUNT_HINDI_QUOTE);
    expect(normalizeBookText('Other copy.')).toBe('Other copy.');
  });
});
