import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import type { Book } from '../data/books';
import { trackEvent } from '../lib/analytics';
import BookCard from './BookCard';
import SectionHeading from './SectionHeading';

export default function BookCarousel({ books }: { books: Book[] }) {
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
    <section id="home-books" className="py-16 md:py-20 scroll-mt-24" aria-label="Explore the Books">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <SectionHeading eyebrow="The Library" title="Explore the Books" />
        <p className="text-text/70 leading-relaxed max-w-xl mx-auto mb-8">
          Discover the complete collection, from suspense and love to faith and personal growth, in Hindi and English.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-8">
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => browse(-1)} aria-label="Previous books" aria-controls="home-book-shelf" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/40 text-gold-text hover:bg-gold/10">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
              aria-controls="home-book-shelf"
              className="carousel-pause inline-flex min-h-11 items-center gap-2 label-caps text-muted hover:text-ink transition-colors"
            >
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              {paused ? 'Play' : 'Pause'} book scrolling
            </button>
            <button type="button" onClick={() => browse(1)} aria-label="Next books" aria-controls="home-book-shelf" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/40 text-gold-text hover:bg-gold/10">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <Link to="/books/" className="btn-caps btn-gold-outline inline-block rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: 'View All Books' })}>
            View All Books
          </Link>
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
        className="book-carousel"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={() => setPaused(true)}
        onFocusCapture={() => setPaused(true)}
        onWheel={(event) => { if (event.deltaX || event.shiftKey) setPaused(true); }}
        onKeyDown={onKeyDown}
      >
        <div ref={trackRef} className="book-carousel-track relative flex w-max py-3">
          {[false, true].map((duplicate) => books.map((book) => (
            <div
              key={`${duplicate ? 'copy' : 'book'}-${book.id}`}
              aria-hidden={duplicate || undefined}
              className={`book-carousel-card mr-6 w-[264px] shrink-0 sm:w-[280px] ${duplicate ? 'cursor-pointer' : ''}`}
              onClick={duplicate ? () => {
                trackEvent('book_explore', { book: book.slug, source: 'home-book-carousel' });
                navigate(`/books/${book.slug}/`);
              } : undefined}
            >
              {/* Loop copies are clickable but stay out of the keyboard and
                  screen-reader order; every title has an original link. */}
              <div inert={duplicate || undefined} className="h-full">
                <BookCard book={book} source="home-book-carousel" showRetailerButtons={false} showSalesBadge />
              </div>
            </div>
          )))}
        </div>
      </div>
      <p id="home-book-shelf-help" className="text-center text-sm text-muted mt-5 px-6">
        Pause to browse at your own pace. Swipe or use the arrow keys to explore the shelf.
      </p>
    </section>
  );
}
