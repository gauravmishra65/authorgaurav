// Uses the same status utility as the application. Node 24 supports type stripping.
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { getBookStatus, getLatestPublishedBook, getCurrentMarketingBook } from '../src/lib/releaseStatus.ts';

for (const line of existsSync('.env') ? readFileSync('.env', 'utf8').split('\n') : []) {
  const match = line.match(/^\s*([\w]+)\s*=\s*(.*?)\s*$/);
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
}
const snapshot = process.argv.includes('--snapshot');
const now = new Date();
let rows;
if (snapshot) rows = JSON.parse(readFileSync('backups/phase-01-books-before.json', 'utf8'));
else {
  const response = await fetch(`${process.env.VITE_SUPABASE_URL}/rest/v1/authorgaurav_books?select=*`, { headers: { apikey: process.env.VITE_SUPABASE_ANON_KEY } });
  if (!response.ok) throw new Error(`Book audit failed: HTTP ${response.status}`);
  rows = await response.json();
}
const books = rows.map(row => ({ id: row.id, slug: row.slug, title: row.title, releaseDate: row.release_date ?? undefined, buyLinks: row.buy_links ?? [], featured: row.featured }));
const issues = [];
const seen = new Set();
const audit = books.map((book, index) => {
  const row = rows[index];
  const status = getBookStatus(book, [], now);
  const computed = status.isUnknown ? 'unknown' : status.isPublished ? 'published' : status.isPreorder ? 'preorder' : 'upcoming';
  if (seen.has(row.slug)) issues.push({ slug: row.slug, kind: 'duplicate-slug' });
  seen.add(row.slug);
  if (status.isUnknown) issues.push({ slug: row.slug, kind: row.release_date ? 'invalid-release-date' : 'missing-release-date' });
  else if (computed !== row.status) issues.push({ slug: row.slug, kind: 'stored-status-mismatch', stored: row.status, computed });
  if (row.status === 'preorder' && !status.isPreorder) issues.push({ slug: row.slug, kind: 'unverified-preorder' });
  return { slug: row.slug, title: row.title, language: row.language, release_date: row.release_date, stored_status: row.status, computed_status: computed, status_match: computed === row.status };
}).sort((a, b) => (a.release_date ?? '9999').localeCompare(b.release_date ?? '9999') || a.slug.localeCompare(b.slug));
if (books.filter(book => book.featured).length > 1) issues.push({ kind: 'multiple-featured-books' });
const report = { asOf: now.toISOString(), source: snapshot ? 'checkpoint snapshot' : 'live Book table (read only)', rows: audit, latestPublished: getLatestPublishedBook(books, now)?.slug ?? null, marketingBook: getCurrentMarketingBook(books)?.slug ?? null, issues };
mkdirSync('reports', { recursive: true });
writeFileSync('reports/phase-01-book-audit.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({ books: rows.length, latestPublished: report.latestPublished, marketingBook: report.marketingBook, issues }, null, 2));
if (issues.length) process.exitCode = 1;
