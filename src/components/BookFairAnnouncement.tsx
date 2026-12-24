import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { bookFairAppearance, isBookFairUpcoming } from '../data/bookFair';

export default function BookFairAnnouncement({ details = false }: { details?: boolean }) {
  const upcoming = isBookFairUpcoming();
  if (!details && !upcoming) return null;
  const headingId = details ? 'book-fair-details-heading' : 'book-fair-home-heading';

  return <section id={details ? bookFairAppearance.slug : 'home-book-fair'} className={`book-fair-announcement${details ? ' is-detailed' : ''}`} aria-labelledby={headingId}>
    <div className="editorial-container book-fair-grid">
      <div className="book-fair-date"><span>January 2027</span><strong>16–18</strong><span>New Delhi</span></div>
      <div className="book-fair-copy">
        <p className="editorial-kicker">{upcoming ? 'Meet Gaurav' : 'Past appearance'} · World Book Fair</p>
        <h2 id={headingId}>Book Signing &amp; Launch</h2>
        <p className="book-fair-stalls">Notion Press &amp; Pan India stalls</p>
        <p className="book-fair-venue"><MapPin size={15} aria-hidden="true" /> Bharat Mandapam, New Delhi</p>
        {details && <p className="book-fair-details">{bookFairAppearance.description}</p>}
      </div>
      <div className="book-fair-actions">{details ? <>
        {upcoming && <Link to="/reader-circle/" className="editorial-button">Get event updates <ArrowUpRight size={17} aria-hidden="true" /></Link>}
        <a href="https://www.nbtindia.gov.in/ndwbf2027/international.aspx" target="_blank" rel="noopener noreferrer" className="editorial-link">Official fair information <ArrowUpRight size={16} aria-hidden="true" /></a>
      </> : <Link to={`/events/#${bookFairAppearance.slug}`} className="editorial-link">Plan your visit <ArrowUpRight size={17} aria-hidden="true" /></Link>}</div>
    </div>
  </section>;
}
