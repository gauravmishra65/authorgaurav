import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookCover from './BookCover';
import { formatReleaseDate, getBookStatus, isRealRetailerUrl } from '../lib/releaseStatus';
import { excerpt } from '../lib/excerpt';
import type { Book } from '../data/books';

interface BookLaunchHeroProps {
  book: Book;
  /** A same-story edition in another language, offered as an exploration link. */
  translationEdition?: Book;
}

/** The homepage's single "current featured book" block — kept deliberately
 * compact (cover, one-line hook, a short real description, Explore Book,
 * Read a Sample if one exists) rather than reproducing the book's full
 * detail page here. Milestone stats, bookstore photos, and the full
 * retailer-button row all have their real home on the book's own page
 * (BookDetail.tsx / BookHero.tsx) — nothing here is lost, just not
 * duplicated on the homepage. */
export default function BookLaunchHero({ book, translationEdition }: BookLaunchHeroProps) {
  const status = getBookStatus(book);

  return (
    <section aria-label="Featured Book" className="bg-ink bg-grain text-ivory relative overflow-hidden">
      <div className="hairline-solid w-full opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-rose/10 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-5xl px-6 py-16">
        <div className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center md:items-start">
            <BookCover {...book} size="lg" href={`/books/${book.slug}/`} priority />
          </div>

          <div className="text-center md:text-left">
            <p className="eyebrow text-gold-lt mb-3">Featured Book · {book.genre}</p>
            <h2 className="font-display text-3xl md:text-5xl mb-4">{book.title}</h2>
            <p className="text-ivory/80 leading-relaxed text-lg italic mb-5 max-w-xl mx-auto md:mx-0">{book.tagline}</p>
            <p className="text-ivory/70 leading-relaxed mb-7 max-w-xl mx-auto md:mx-0">{excerpt(book.synopsis, 360)}</p>

            {status.isUpcoming && book.releaseDate && (
              <p className="label-caps text-2xs text-gold-lt border border-gold/40 rounded-full px-3 py-1 inline-block mb-7">
                {status.publicLabel} · {formatReleaseDate(book.releaseDate)}
              </p>
            )}

            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link to={`/books/${book.slug}/`} className="btn-caps btn-gold inline-flex items-center gap-2 rounded-xs px-6 py-3">
                Explore the Book <ArrowRight size={16} />
              </Link>
              {isRealRetailerUrl(book.sampleUrl) && (
                <a href={book.sampleUrl} target="_blank" rel="noopener noreferrer" className="btn-caps btn-gold-outline inline-flex items-center gap-2 rounded-xs px-6 py-3" style={{ color: 'var(--gold-lt)' }}>
                  Read a Sample <ExternalLink size={16} />
                </a>
              )}
            </div>
            {translationEdition && (
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm">
                <span className="text-ivory/70">Choose Edition</span>
                {[book, translationEdition].map(edition => (
                  <Link key={edition.id} to={`/books/${edition.slug}/`} className="text-gold-lt underline underline-offset-4 py-2">{edition.language}</Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
