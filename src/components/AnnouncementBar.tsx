import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CalendarDays, Pause, Play } from 'lucide-react';
import { getBookAnnouncement } from '../data/announcement';
import { bookFairAppearance, isBookFairUpcoming } from '../data/bookFair';
import { fetchBooks } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';

export default function AnnouncementBar() {
  const { pathname } = useLocation();
  const [motionPaused, setMotionPaused] = useState(false);
  const { data: books } = useSupabaseData(fetchBooks, []);
  if (pathname === '/' && isBookFairUpcoming()) {
    return (
      <div role="region" aria-label="Site announcement" className="site-announcement site-announcement--book-fair">
        <div className="book-fair-ribbon-shell" data-motion-paused={motionPaused}>
          <Link to={`/events/#${bookFairAppearance.id}`} className="book-fair-ribbon">
            <span className="book-fair-ribbon-title"><CalendarDays size={18} aria-hidden="true" /> World Book Fair</span>
            <span className="book-fair-ribbon-details">
              <span className="sr-only">Book Signing &amp; Launch · 16–18 January 2027 · Notion Press &amp; Pan India stalls.</span>
              <span className="book-fair-ribbon-track" aria-hidden="true">
                {[0, 1, 2].map(copy => (
                  <span className="book-fair-ribbon-copy" key={copy}>
                    <strong>Book Signing &amp; Launch</strong>
                    <span className="book-fair-ribbon-date">16–18 January 2027</span>
                    <span>Notion Press &amp; Pan India stalls</span>
                  </span>
                ))}
              </span>
            </span>
            <span className="book-fair-ribbon-cta">View details <ArrowRight size={16} aria-hidden="true" /></span>
          </Link>
          <button
            type="button"
            className="book-fair-ribbon-toggle"
            aria-label={motionPaused ? 'Resume ribbon movement' : 'Pause ribbon movement'}
            title={motionPaused ? 'Resume ribbon movement' : 'Pause ribbon movement'}
            onClick={() => setMotionPaused(paused => !paused)}
          >
            {motionPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    );
  }
  const activeAnnouncement = getBookAnnouncement(books ?? []);
  if (!activeAnnouncement) return null;

  return (
    <div role="region" aria-label="Site announcement" className="site-announcement">
      <span>{activeAnnouncement.message}</span><span aria-hidden="true">·</span>
      <Link to={activeAnnouncement.ctaHref}>{activeAnnouncement.ctaLabel} <ArrowRight size={15} aria-hidden="true" /></Link>
    </div>
  );
}
