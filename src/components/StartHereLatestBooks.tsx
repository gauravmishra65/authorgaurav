import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Book } from '../data/books';
import { readerIntroductions } from '../data/readerIntroductions';
import { getBookStatus, sortBooksByReleaseDate, formatReleaseDate } from '../lib/releaseStatus';
import { excerpt } from '../lib/excerpt';
import { trackEvent } from '../lib/analytics';
import BookCover from './BookCover';

export default function StartHereLatestBooks({ books }: { books: Book[] }) {
  const latest = sortBooksByReleaseDate(books.filter(book => getBookStatus(book).isPublished)).slice(0, 4);
  if (!latest.length) return null;

  return <section className="start-latest editorial-container" aria-labelledby="start-latest-heading">
    <div className="start-latest-heading">
      <div><p className="editorial-kicker">The latest books</p><h2 id="start-latest-heading">A fresh place to begin.</h2></div>
      <p>Explore the {latest.length === 4 ? 'four ' : ''}most recent published books, in English and Hindi.</p>
    </div>
    <div className="start-latest-grid">{latest.map((book, index) => {
      const onClick = () => trackEvent('start_here_book_click', { book: book.slug, source: 'latest-books' });
      return <article key={book.id} className="start-latest-book" data-latest-book={book.slug} aria-labelledby={`latest-${book.slug}`}>
        <div className="start-latest-cover"><BookCover {...book} size="feature" href={`/books/${book.slug}/`} onClick={onClick} /></div>
        <div className="start-latest-copy">
          <p className="start-latest-meta">{String(index + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {book.language} <span aria-hidden="true">·</span> <time dateTime={book.releaseDate}>{formatReleaseDate(book.releaseDate!)}</time></p>
          <h3 id={`latest-${book.slug}`} lang={book.language === 'Hindi' ? 'hi' : undefined}>{book.title}</h3>
          <p className="start-latest-summary" lang={book.language === 'Hindi' ? 'hi' : undefined}>{readerIntroductions[book.slug] ?? excerpt(book.synopsis || book.tagline, 300)}</p>
          <Link to={`/books/${book.slug}/`} className="editorial-link" onClick={onClick} aria-label={`Explore ${book.title}`}>Explore the book <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </article>;
    })}</div>
  </section>;
}
