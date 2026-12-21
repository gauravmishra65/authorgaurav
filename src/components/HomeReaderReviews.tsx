import { Link } from 'react-router-dom';
import { fetchFeaturedTestimonials } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { getHomepageReviews } from '../lib/homepageSelection';
import TestimonialMeta from './TestimonialMeta';
import { excerpt } from '../lib/excerpt';

export default function HomeReaderReviews() {
  const { data } = useSupabaseData(() => fetchFeaturedTestimonials(8), []);
  const reviews = getHomepageReviews(data ?? []);
  if (!reviews.length) return null;
  return (
    <section aria-labelledby="reader-reviews-heading" className="bg-ivory py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-10">
          <p className="eyebrow text-gold-text mb-3">What Readers Say</p>
          <h2 id="reader-reviews-heading" className="font-display text-3xl md:text-4xl text-ink">Readers on the books</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map(review => (
            <figure key={`${review.name}:${review.quote}`} className="border-t border-gold/35 pt-6 flex flex-col">
              <blockquote className="text-text/85 leading-relaxed italic mb-5">“{excerpt(review.quote, 240)}”</blockquote>
              <figcaption className="text-sm text-muted mt-auto leading-relaxed">
                <TestimonialMeta t={review} bookLabel={review.book ? <> · <span className="text-gold-text">{review.book}</span></> : undefined} />
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center mt-10"><Link to="/testimonials/" className="label-caps text-gold-text underline underline-offset-4">Read All Reader Reviews</Link></div>
      </div>
    </section>
  );
}
