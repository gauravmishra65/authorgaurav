import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Book } from '../data/books';
import { trackEvent } from '../lib/analytics';

interface HomeHeroProps {
  primaryBook?: Book;
  secondaryBook?: Book;
  isLatestRelease: boolean;
  loading: boolean;
}

function HeroCover({ book, small = false }: { book: Book; small?: boolean }) {
  const [failedSource, setFailedSource] = useState<string>();
  if (!book.imageSrc || failedSource === book.imageSrc) {
    return <span role="img" className={`home-hero-cover-fallback${small ? ' is-small' : ''}`} aria-label={`${book.title} cover unavailable`}>{small ? 'GM' : book.title}</span>;
  }
  return <img
    src={book.imageSrc}
    alt={small ? '' : `${book.title} by ${book.author} book cover`}
    width={book.imageWidth ?? 240}
    height={book.imageHeight ?? 360}
    className={small ? 'home-hero-secondary-cover' : 'home-hero-cover'}
    loading="eager"
    fetchPriority={small ? undefined : 'high'}
    decoding="async"
    onError={() => setFailedSource(book.imageSrc)}
  />;
}

export default function HomeHero({ primaryBook, secondaryBook, isLatestRelease, loading }: HomeHeroProps) {
  const explore = (book: Book, source: string) => trackEvent('book_explore', { book: book.slug, source });
  return <section aria-labelledby="home-heading" className="home-hero editorial-container">
    <div className="home-hero-copy">
      <p className="editorial-kicker">The writing world of Gaurav Mishra</p>
      <h1 id="home-heading">Many worlds.<br />One <em>curious</em><br />mind.</h1>
      <p className="home-hero-description">Stories of love, faith, ambition and the hidden systems that shape our lives. In Hindi and English.</p>
      <div className="home-hero-actions">
        <Link to="/books/" className="editorial-button" onClick={() => trackEvent('homepage_cta_click', { label: 'Explore the Books', source: 'homepage-hero' })}>Explore the books <ArrowRight size={18} aria-hidden="true" /></Link>
        <Link to="/about/" className="editorial-link" onClick={() => trackEvent('homepage_cta_click', { label: 'Meet Gaurav', source: 'homepage-hero' })}>Meet Gaurav <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      {secondaryBook && <Link to={`/books/${secondaryBook.slug}/`} className="home-hero-secondary" onClick={() => explore(secondaryBook, 'homepage-secondary')}>
        <HeroCover book={secondaryBook} small />
        <span><span className="home-hero-secondary-label">{secondaryBook.categories?.includes('Thriller') ? 'In the mood for suspense?' : 'Also explore'}</span><span className="home-hero-secondary-title">Enter the world of {secondaryBook.title}</span></span>
        <ArrowUpRight size={19} aria-hidden="true" />
      </Link>}
    </div>
    {primaryBook ? <article className="home-hero-feature" aria-label={primaryBook.title}>
      <p className="editorial-kicker">{isLatestRelease ? 'The latest release' : 'Featured book'}</p>
      <Link className="home-hero-cover-link" to={`/books/${primaryBook.slug}/`} aria-label={`${primaryBook.title}: view details`} onClick={() => explore(primaryBook, 'homepage-featured')}><HeroCover book={primaryBook} /></Link>
      <h2 lang={primaryBook.language === 'Hindi' ? 'hi' : undefined}>{primaryBook.title}</h2>
      {(primaryBook.tagline || primaryBook.subtitle) && <p className="home-hero-tagline" lang={primaryBook.language === 'Hindi' ? 'hi' : undefined}>{primaryBook.tagline || primaryBook.subtitle}</p>}
      <Link to={`/books/${primaryBook.slug}/`} className="editorial-link" onClick={() => explore(primaryBook, 'homepage-featured')}>Discover the book <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </article> : <div className="home-hero-feature home-hero-empty" aria-busy={loading}>
      <p className="editorial-kicker">{loading ? 'Opening the bookshelf' : 'The collection'}</p>
      <p className="home-hero-empty-title">A world for every reader.</p>
      <Link to="/books/" className="editorial-link">Browse the books <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>}
  </section>;
}
