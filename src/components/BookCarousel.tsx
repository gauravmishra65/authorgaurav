import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import type { Book } from '../data/books';
import { trackEvent } from '../lib/analytics';
import BookCover from './BookCover';
import { sortBooksByDisplayOrder } from '../lib/bookDisplayOrder';

export default function BookCarousel({ books: sourceBooks }: { books: Book[] }) {
  const books = useMemo(() => sortBooksByDisplayOrder(sourceBooks), [sourceBooks]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const shelfRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const shelf = shelfRef.current;
    const track = trackRef.current;
    if (!shelf || !track || paused || hovered || books.length < 2) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastTime = 0;
    let position = shelf.scrollLeft;
    let visible = false;

    const advance = (time: number) => {
      // Native scrolling lets pause, swipe and keyboard browsing keep the
      // current book in place. Keep fractional pixels between frames.
      const cycleWidth = track.scrollWidth / 2;
      if (cycleWidth > shelf.clientWidth) {
        if (lastTime) position += Math.min(time - lastTime, 64) * 0.034;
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
      if (visible && !document.hidden && !motion.matches) {
        frame = requestAnimationFrame(advance);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(shelf);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
    };
  }, [books.length, paused, hovered]);

  function browse(direction: number) {
    setPaused(true);
    const shelf = shelfRef.current;
    const card = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!shelf || !card) return;
    shelf.scrollBy({ left: direction * (card.offsetWidth + 24) });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      browse(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setPaused(true);
      const lastBook = trackRef.current?.children[books.length - 1] as HTMLElement | undefined;
      event.currentTarget.scrollLeft = event.key === 'Home' ? 0 : (lastBook?.offsetLeft ?? 0);
    }
  }

  if (books.length === 0) return null;

  return (
    <section id="home-books" className="bg-cream py-6 md:py-8 scroll-mt-24" aria-label="Book collage">
      <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-3 mb-2">
        <div>
          <p className="eyebrow text-gold-text mb-1">The Collection</p>
          <h2 className="font-display text-2xl md:text-3xl text-ink">On the bookshelf</h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => browse(-1)} aria-label="Previous books" aria-controls="home-book-shelf" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/40 text-gold-text"><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} aria-controls="home-book-shelf" className="carousel-pause inline-flex min-h-11 min-w-11 items-center gap-2 px-2 text-sm text-gold-text">
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? 'Play' : 'Pause'} book scrolling
          </button>
          <button type="button" onClick={() => browse(1)} aria-label="Next books" aria-controls="home-book-shelf" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/40 text-gold-text"><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>

      <div
        id="home-book-shelf"
        ref={shelfRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="All books"
        aria-describedby="home-book-shelf-help"
        tabIndex={0}
        className="book-carousel mx-auto max-w-6xl"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={() => setPaused(true)}
        onFocusCapture={() => setPaused(true)}
        onWheel={(event) => { if (event.deltaX || event.shiftKey) setPaused(true); }}
        onKeyDown={onKeyDown}
      >
        <div ref={trackRef} className="book-carousel-track relative flex w-max pt-5 pb-3">
          {[false, true].map((duplicate) => books.map((book, index) => (
            <div
              key={`${duplicate ? 'copy' : 'book'}-${book.id}`}
              aria-hidden={duplicate || undefined}
              data-book-slug={duplicate ? undefined : book.slug}
              className={`book-collage-item mr-6 w-[80px] md:w-[104px] shrink-0 ${index % 2 ? 'pt-3' : ''} ${duplicate ? 'book-collage-copy cursor-pointer' : ''}`}
              onClick={duplicate ? () => {
                trackEvent('book_explore', { book: book.slug, source: 'home-book-carousel' });
                navigate(`/books/${book.slug}/`);
              } : undefined}
            >
              {duplicate ? <>
                <BookCover {...book} size="collage" />
                <p className="text-xs text-ink leading-snug mt-3 line-clamp-2">{book.title}</p>
              </> : <Link to={`/books/${book.slug}/`} className="block rounded-sm" aria-label={`${book.title}: view details`} onClick={() => trackEvent('book_explore', { book: book.slug, source: 'home-book-carousel' })}>
                <BookCover {...book} size="collage" />
                <p className="text-xs text-ink leading-snug mt-3 line-clamp-2">{book.title}</p>
              </Link>}
            </div>
          )))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 mt-3 flex flex-wrap justify-between gap-3 text-sm">
        <p id="home-book-shelf-help" className="text-muted">Swipe or use the arrow keys to browse.</p>
        <Link to="/books/" className="text-gold-text underline underline-offset-4">View all books</Link>
      </div>
    </section>
  );
}
