import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import EmailStrip from '../components/EmailStrip';
import BlogPreview from '../components/BlogPreview';
import HomeReaderReviews from '../components/HomeReaderReviews';
import BookLaunchHero from '../components/BookLaunchHero';
import HomeSelectedBooks from '../components/HomeSelectedBooks';
import SectionHeading from '../components/SectionHeading';
import { fetchBooks } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { buildPersonStructuredData } from '../components/PersonStructuredData';
import { SITE_URL } from '../lib/url';
import { getFeaturedBook } from '../lib/releaseStatus';
import { getTranslationEdition } from '../data/books';
import { trackEvent } from '../lib/analytics';

function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Gaurav Mishra',
        url: `${SITE_URL}/`,
      },
      buildPersonStructuredData(),
    ],
  };
}

const readingMoods = [
  { label: 'Suspense & Mystery', category: 'Thriller' },
  { label: 'Love & Relationships', category: 'Romance' },
  { label: 'Faith & Reflection', category: 'Spiritual' },
  { label: 'Life & Personal Growth', category: 'Personal Growth' },
];

export default function Home() {
  // The introduction, reader reviews and journal render independently of books.
  const { data: books } = useSupabaseData(fetchBooks, []);

  const featuredBook = books ? getFeaturedBook(books) : undefined;
  const featuredTranslationEdition = featuredBook && books ? getTranslationEdition(featuredBook, books) : undefined;

  return (
    <>
      <Seo
        title="Gaurav Mishra | Author of Shadow Code, Offbeat Love and Spiritual Books"
        description="Explore books by Gaurav Mishra, including the techno-financial thriller Shadow Code, contemporary fiction and accessible spiritual books in Hindi and English."
        jsonLd={buildJsonLd()}
      />

      {/* HERO — a calm, editorial opening before the specific book promotion
          below, replacing what used to be only a screen-reader-only h1. */}
      <section aria-labelledby="home-heading" className="bg-cream py-12 md:py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 id="home-heading" className="font-display text-3xl md:text-5xl text-ink mb-5 leading-tight">
            Stories of suspense, love, faith and the choices that shape our lives.
          </h1>
          <p className="text-text/70 leading-relaxed text-lg mb-6 max-w-xl mx-auto">
            Gaurav Mishra writes thrillers, contemporary fiction and spiritual books in Hindi and English.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 mb-5">
            <Link to="/books/" className="btn-caps btn-gold rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: 'Explore the Books' })}>Explore the Books</Link>
            <Link to="/start-here/" className="btn-caps btn-gold-outline rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: 'Start Here' })}>Start Here</Link>
          </div>
          <Link to="/reader-circle/" className="label-caps text-2xs text-gold-text hover:text-ink transition-colors" onClick={() => trackEvent('homepage_cta_click', { label: 'Join the Reader Circle' })}>
            Join the Reader Circle
          </Link>
        </div>
      </section>

      {/* Marketing priority remains independent of the latest dated publication. */}
      {featuredBook && <BookLaunchHero book={featuredBook} translationEdition={featuredTranslationEdition} />}

      {/* START HERE teaser — a lighter pointer to the full /start-here
          experience, not a reproduction of it. */}
      <section aria-label="Start Here" className="bg-ivory py-12 md:py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <SectionHeading title="Not sure where to begin?" />
          <p className="text-muted leading-relaxed mb-7">
            Choose the kind of reading you are in the mood for, and find a book that fits.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {readingMoods.map((mood) => (
              <Link
                key={mood.category}
                to={`/books/?category=${encodeURIComponent(mood.category)}`}
                className="label-caps text-2xs text-gold-text border border-gold/40 rounded-full px-4 py-3 min-h-11 inline-flex items-center hover:bg-gold/15 hover:border-gold transition-colors"
                onClick={() => trackEvent('homepage_cta_click', { label: mood.label, source: 'reading-mood' })}
              >
                {mood.label} <ArrowRight size={13} className="ml-2" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link to="/start-here/" className="btn-caps btn-gold inline-flex items-center gap-2 rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: 'Find Your Next Read' })}>
            Find Your Next Read <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {books && <HomeSelectedBooks books={books} />}
      <HomeReaderReviews />
      <BlogPreview />

      <div id="reader-circle" className="scroll-mt-20">
        <EmailStrip
          heading="Join the Reader Circle"
          subheading="One email a month with new releases and the stories behind the books. Choose your reading interests. Unsubscribe anytime."
          showGenrePreference
          source="homepage-reader-circle"
        />
      </div>
    </>
  );
}
