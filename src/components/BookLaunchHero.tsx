import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookCover from './BookCover';
import { formatReleaseDate, getBookStatus, isRealRetailerUrl } from '../lib/releaseStatus';
import { excerpt } from '../lib/excerpt';
import { trackEvent } from '../lib/analytics';
import type { Book } from '../data/books';

interface BookLaunchHeroProps {
  book: Book;
  companionBook?: Book;
  translationEdition?: Book;
  latestReleaseId?: string;
}

/** Editorial features are independent of date-based latest-release selection. */
export default function BookLaunchHero({ book, companionBook, translationEdition, latestReleaseId }: BookLaunchHeroProps) {
  const features = companionBook && companionBook.id !== book.id ? [book, companionBook] : [book];
  return <section aria-label="Featured Book" className="bg-ink bg-grain text-ivory relative overflow-hidden">
    <div className="hairline-solid w-full opacity-30" />
    <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-rose/10 via-transparent to-transparent" />
    <div className={`relative mx-auto max-w-7xl px-6 py-6 md:py-10 grid gap-8 lg:gap-10 ${features.length > 1 ? 'lg:grid-cols-2' : ''}`}>
      {features.map((featured, index) => {
        const status = getBookStatus(featured);
        const isLatest = featured.id === latestReleaseId;
        const edition = index === 0 ? translationEdition : undefined;
        return <article key={featured.id} aria-label={featured.title} className={`grid content-start grid-cols-[100px_minmax(0,1fr)] md:grid-cols-[140px_minmax(0,1fr)] gap-x-4 md:gap-x-6 gap-y-4 ${index > 0 ? 'border-t border-gold/25 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0' : ''}`}>
          <div className="md:row-span-2"><BookCover {...featured} size="feature" href={`/books/${featured.slug}/`} priority={index === 0} /></div>
          <div className="min-w-0">
            <p className="eyebrow text-gold-lt mb-2">{isLatest ? 'Latest Release' : 'Featured Book'} · {featured.genre}</p>
            <h2 className="font-display text-2xl md:text-3xl mb-3">{featured.title}</h2>
            <p className="text-ivory/80 leading-relaxed text-base italic">{featured.tagline}</p>
            <p className="hidden md:block text-ivory/70 leading-relaxed text-sm mt-4">{excerpt(featured.synopsis, 180)}</p>
            {status.isUpcoming && featured.releaseDate && <p className="text-sm text-gold-lt mt-3">{status.publicLabel} · {formatReleaseDate(featured.releaseDate)}</p>}
            {isLatest && featured.releaseDate && <p className="text-sm text-gold-lt mt-3">{formatReleaseDate(featured.releaseDate)}</p>}
          </div>
          <div className="col-span-2 md:col-span-1 md:col-start-2">
            <div className="flex flex-wrap gap-3">
              <Link to={`/books/${featured.slug}/`} onClick={() => trackEvent('book_explore', { book: featured.slug, source: 'homepage-featured' })} className="btn-caps btn-gold inline-flex items-center gap-2 rounded-xs px-5 py-3">Explore the Book <ArrowRight size={16} aria-hidden="true" /></Link>
              {isRealRetailerUrl(featured.sampleUrl) && <a href={featured.sampleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-gold-lt underline underline-offset-4">Read a Sample <ExternalLink size={16} aria-hidden="true" /></a>}
            </div>
            {edition && <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="text-ivory/70">Choose Edition</span>
              {[featured, edition].map(item => <Link key={item.id} to={`/books/${item.slug}/`} className="text-gold-lt underline underline-offset-4 py-2">{item.language}</Link>)}
            </div>}
          </div>
        </article>;
      })}
    </div>
  </section>;
}
