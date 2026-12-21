import { Link } from 'react-router-dom';
import type { Book } from '../data/books';
import BookCover from './BookCover';
import { getHomepageBooks } from '../lib/homepageSelection';
import { formatReleaseDate, getLatestPublishedBook } from '../lib/releaseStatus';
import { trackEvent } from '../lib/analytics';

export default function HomeSelectedBooks({ books }: { books: Book[] }) {
  const selected = getHomepageBooks(books);
  const latest = getLatestPublishedBook(books);
  if (!selected.length) return null;
  return (
    <section aria-labelledby="selected-books-heading" className="bg-cream py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-10">
          <p className="eyebrow text-gold-text mb-3">Selected Books</p>
          <h2 id="selected-books-heading" className="font-display text-3xl md:text-4xl text-ink">Explore the Books</h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">Fiction, spiritual reading and stories drawn from different corners of life.</p>
        </div>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {selected.map(book => {
            const isLatest = book.id === latest?.id;
            const onExplore = () => trackEvent('book_explore', { book: book.slug, source: 'homepage-selected' });
            return (
              <article key={book.id} data-book-slug={book.slug} aria-label={isLatest ? 'Latest Release' : undefined} role={isLatest ? 'region' : undefined} className="flex flex-col items-center text-center">
                <p className="label-caps text-2xs text-gold-text mb-5">{isLatest ? 'Latest Release' : book.categories?.[0] ?? book.genre}</p>
                <BookCover {...book} size="md" href={`/books/${book.slug}/`} onClick={onExplore} />
                <p className="text-2xs text-muted mt-5 mb-2">{book.language}{isLatest && book.releaseDate ? ` · ${formatReleaseDate(book.releaseDate)}` : ''}</p>
                <h3 className="font-display text-xl text-ink mb-3"><Link to={`/books/${book.slug}/`} onClick={onExplore} className="hover:text-gold-text">{book.title}</Link></h3>
                <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">{book.tagline}</p>
                <Link to={`/books/${book.slug}/`} onClick={onExplore} className="label-caps text-2xs text-gold-text underline underline-offset-4 mt-auto">Explore Book</Link>
              </article>
            );
          })}
        </div>
        <div className="text-center mt-10"><Link to="/books/" className="btn-caps btn-gold-outline inline-block rounded-xs px-6 py-3">View All Books</Link></div>
      </div>
    </section>
  );
}
