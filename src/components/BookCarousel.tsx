import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import type { Book } from '../data/books';
import { trackEvent } from '../lib/analytics';
import { getBookStatus } from '../lib/releaseStatus';
import BookCover from './BookCover';
import { sortBooksByDisplayOrder } from '../lib/bookDisplayOrder';

export default function BookCarousel({ books: sourceBooks }: { books: Book[] }) {
  const books = useMemo(() => sortBooksByDisplayOrder(sourceBooks), [sourceBooks]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [canLoop, setCanLoop] = useState(false);
  const shelfRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const shelf = shelfRef.current;
    const card = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!shelf || !card) return;
    const observer = new ResizeObserver(() => {
      const step = card.offsetWidth + parseFloat(getComputedStyle(card).marginRight);
      setCanLoop(books.length > 1 && books.length * step > shelf.clientWidth);
    });
    observer.observe(shelf);
    observer.observe(card);
    return () => observer.disconnect();
  }, [books.length]);

  useEffect(() => {
    const shelf = shelfRef.current;
    const track = trackRef.current;
    if (!shelf || !track || paused || hovered || !canLoop) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastTime = 0;
    let position = shelf.scrollLeft;
    let visible = false;
    const advance = (time: number) => {
      const card = track.firstElementChild as HTMLElement;
      const cycleWidth = books.length * (card.offsetWidth + parseFloat(getComputedStyle(card).marginRight));
      if (cycleWidth > shelf.clientWidth) {
        if (lastTime) position += Math.min(time - lastTime, 64) * 0.026;
        position %= cycleWidth;
        shelf.scrollLeft = position;
      }
      lastTime = time;
      frame = requestAnimationFrame(advance);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      position = shelf.scrollLeft;
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(advance);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(shelf);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', update); motion.removeEventListener('change', update); };
  }, [books.length, paused, hovered, canLoop]);

  function browse(direction: number) {
    setPaused(true);
    const shelf = shelfRef.current;
    const card = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!shelf || !card) return;
    shelf.scrollBy({ left: direction * (card.offsetWidth + parseFloat(getComputedStyle(card).marginRight)) });
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); browse(event.key === 'ArrowRight' ? 1 : -1); }
    else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault(); setPaused(true);
      const lastBook = trackRef.current?.children[books.length - 1] as HTMLElement | undefined;
      event.currentTarget.scrollLeft = event.key === 'Home' ? 0 : (lastBook?.offsetLeft ?? 0);
    }
  }
  if (!books.length) return null;
  return <section id="home-books" className="home-books" aria-label="Book collection">
    <div className="editorial-container">
      <div className="home-section-heading"><div><p className="editorial-kicker">01 / The collection</p><h2>Find your next world.</h2></div><div className="home-shelf-controls">
        <button type="button" onClick={() => browse(-1)} aria-label="Previous books" aria-controls="home-book-shelf" className="home-shelf-arrow"><ArrowLeft size={19} aria-hidden="true" /></button>
        <button type="button" onClick={() => setPaused(value => !value)} aria-label={`${paused ? 'Play' : 'Pause'} book scrolling`} aria-pressed={paused} aria-controls="home-book-shelf" className="carousel-pause home-shelf-pause" hidden={!canLoop}>{paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}<span>{paused ? 'Play' : 'Pause'}</span></button>
        <button type="button" onClick={() => browse(1)} aria-label="Next books" aria-controls="home-book-shelf" className="home-shelf-arrow"><ArrowRight size={19} aria-hidden="true" /></button>
      </div></div>
      <div id="home-book-shelf" ref={shelfRef} role="region" aria-roledescription="carousel" aria-label="All books" aria-describedby="home-book-shelf-help" tabIndex={0} className="book-carousel home-book-shelf" data-can-loop={canLoop}
        onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)} onPointerDown={() => setPaused(true)} onFocusCapture={() => setPaused(true)} onWheel={event => { if (event.deltaX || event.shiftKey) setPaused(true); }} onKeyDown={onKeyDown}>
        <div ref={trackRef} className="home-shelf-track">
          {[false, true].map(duplicate => books.map(book => {
            const status = getBookStatus(book);
            const content = <><div className="home-shelf-cover-slot"><BookCover {...book} size="shelf" /></div><p className="home-shelf-title" lang={book.language === 'Hindi' ? 'hi' : undefined}>{book.title}</p><p className="home-shelf-meta"><span>{book.language}</span>{!status.isPublished && <span className="home-shelf-status">{status.publicLabel}</span>}</p></>;
            return <div key={`${duplicate ? 'copy' : 'book'}-${book.id}`} aria-hidden={duplicate || undefined} data-book-slug={duplicate ? undefined : book.slug} className={`home-shelf-card${duplicate ? ' book-collage-copy' : ''}`} onClick={duplicate ? () => { trackEvent('book_explore', { book: book.slug, source: 'home-book-carousel' }); navigate(`/books/${book.slug}/`); } : undefined}>
              {duplicate ? content : <Link to={`/books/${book.slug}/`} aria-label={`${book.title} — ${book.language}. ${status.publicLabel}. View details`} title={book.title} onClick={() => trackEvent('book_explore', { book: book.slug, source: 'home-book-carousel' })}>{content}</Link>}
            </div>;
          }))}
        </div>
      </div>
      <div className="home-shelf-bottom"><p id="home-book-shelf-help">{books.length} books · Hindi &amp; English<br /><span>Swipe or use the arrow keys to browse.</span></p><Link to="/books/" className="editorial-link">View all books <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </div>
  </section>;
}
