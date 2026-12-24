import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fetchFeaturedTestimonials } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { getHomepageReviews, getHomepageReviewExcerpt } from '../lib/homepageSelection';
export default function HomeReaderReviews() {
  const { data } = useSupabaseData(() => fetchFeaturedTestimonials(8), []);
  const reviews = getHomepageReviews(data ?? []);
  if (!reviews.length) return null;
  return <section aria-labelledby="reader-reviews-heading" className="home-reviews"><div className="editorial-container">
    <div className="home-section-heading"><div><p className="editorial-kicker">In readers’ words</p><h2 id="reader-reviews-heading">After the last page.</h2><p className="home-section-note">Selected excerpts from reader reviews.</p></div><Link to="/testimonials/" className="editorial-link">Read all reviews <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    <div className="home-review-grid">{reviews.map(review => <figure key={`${review.name}:${review.quote}`}>
      <span className="home-quote-mark" aria-hidden="true">“</span><blockquote>{getHomepageReviewExcerpt(review)}</blockquote><figcaption><strong>{review.name.trim()}</strong><span>On <em>{review.book}</em></span><span className="home-review-source">{review.sourceUrl ? <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer">{review.source}</a> : review.source}</span></figcaption>
    </figure>)}</div>
  </div></section>;
}
