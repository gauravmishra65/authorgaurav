import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import EmailStrip from '../components/EmailStrip';
import BlogPreview from '../components/BlogPreview';
import NewsPreview from '../components/NewsPreview';
import Testimonials from '../components/Testimonials';
import PressStrip from '../components/PressStrip';
import BookLaunchHero from '../components/BookLaunchHero';
import BookCarousel from '../components/BookCarousel';
import JyotishPromo from '../components/jyotish/JyotishPromo';
import SectionHeading from '../components/SectionHeading';
import { fetchBooks } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { buildPersonStructuredData } from '../components/PersonStructuredData';
import { SITE_URL } from '../lib/url';
import { getFeaturedBook, getLatestPublishedBook, formatReleaseDate } from '../lib/releaseStatus';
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
  // Deliberately not gating the whole page behind this fetch — the hero,
  // testimonials, news, and blog previews below don't need book data, so
  // they render (and fire their own queries) immediately instead of
  // waiting on this one to resolve first.
  const { data: books } = useSupabaseData(fetchBooks, []);

  const featuredBook = books ? getFeaturedBook(books) : undefined;
  const latestBook = books ? getLatestPublishedBook(books) : undefined;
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
      <section className="bg-cream py-10 md:py-14 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-display text-3xl md:text-5xl text-ink mb-4 leading-tight">
            Stories of suspense, love and faith.
          </h1>
          <p className="text-text/70 leading-relaxed text-lg mb-6 max-w-xl mx-auto">
            Discover Gaurav Mishra's thrillers, contemporary fiction and spiritual books in Hindi and English.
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

      {/* Marketing priority is independent of the latest dated publication. */}
      {latestBook && (
        <section aria-label="Latest Release" className="mx-auto max-w-5xl px-6 py-8 text-center">
          <p className="eyebrow text-gold-text mb-2">Latest Release</p>
          <h2 className="font-display text-2xl"><Link to={'/books/' + latestBook.slug + '/'}>{latestBook.title}</Link></h2>
          <p className="text-sm text-muted mt-2">{formatReleaseDate(latestBook.releaseDate!)}</p>
        </section>
      )}
      {featuredBook && <BookLaunchHero book={featuredBook} translationEdition={featuredTranslationEdition} />}

      {/* The Gaurav Jyotish Android app, with its Google Play link. */}
      <JyotishPromo />

      {/* Include every catalogue entry, including Hindi and upcoming editions. */}
      {books && <BookCarousel books={books} />}

      <PressStrip />

      {/* START HERE teaser — a lighter pointer to the full /start-here
          experience, not a reproduction of it. */}
      <section className="bg-ink bg-grain text-ivory py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <SectionHeading title="Not sure where to begin?" tone="dark" />
          <p className="text-ivory/75 leading-relaxed mb-7">
            Choose the kind of reading you are in the mood for, and find a book that fits.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {readingMoods.map((mood) => (
              <Link
                key={mood.category}
                to={`/books/?category=${encodeURIComponent(mood.category)}`}
                className="label-caps text-2xs text-gold-lt border border-gold/40 rounded-full px-4 py-3 min-h-11 inline-flex items-center hover:bg-gold/15 hover:border-gold transition-colors"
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

      <Testimonials />

      {/* ABOUT teaser — short on purpose; the full biography lives at /about. */}
      <section className="bg-cream py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <SectionHeading title="About Gaurav" />
          <p className="text-text/70 leading-relaxed mb-7">
            Gaurav Mishra writes across genres, from contemporary fiction and financial thrillers to spiritual books. His work is shaped by curiosity about people, relationships, belief and the systems that influence everyday life.
          </p>
          <Link to="/about/" className="btn-caps btn-gold-outline inline-block rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: "Read Gaurav's Story" })}>Read Gaurav's Story</Link>
        </div>
      </section>

      <NewsPreview />
      <BlogPreview />

      {/* WRITETOGETHERHUB — a compact pointer, not the full three-card
          section (that still lives in full at /write-together-hub and on
          /writing-resources, via the shared WriteTogetherHub component). */}
      <section className="bg-ink bg-grain text-ivory py-16 text-center">
        <div className="mx-auto max-w-xl px-6">
          <span className="inline-block rounded-full border border-gold/40 px-4 py-1.5 label-caps text-gold-lt mb-5">A Home for Writers</span>
          <h2 className="font-display text-2xl md:text-3xl mb-4">WriteTogetherHub</h2>
          <p className="text-ivory/75 leading-relaxed mb-7">
            A free community and guided-learning platform for new and returning writers, founded by Gaurav.
          </p>
          <Link to="/write-together-hub/" className="btn-caps btn-gold inline-block rounded-xs px-6 py-3" onClick={() => trackEvent('writetogetherhub_click', { source: 'homepage-teaser' })}>Visit WriteTogetherHub</Link>
        </div>
      </section>

      <div id="reader-circle" className="scroll-mt-20">
        <EmailStrip
          heading="Join Gaurav's Reader Circle"
          subheading="One email a month with new releases and the stories behind the books. Choose your reading interests. Unsubscribe anytime."
          showGenrePreference
          source="homepage-reader-circle"
        />
        <p className="text-center text-sm text-muted max-w-xl mx-auto px-6 pt-5 pb-4">
          Writing a book of your own? Choose “Writing resources” when you join to download the manuscript-formatting checklist after signup.
        </p>
        <p className="text-center px-6 pb-10">
          <Link to="/reader-circle/" className="label-caps text-2xs text-gold-text hover:text-ink transition-colors">
            See Everything the Reader Circle Includes
          </Link>
        </p>
      </div>

      {/* FINAL CTA — a short closing nudge, not a new section's worth of content. */}
      <section className="bg-cream py-16 text-center border-t border-gold/15">
        <div className="mx-auto max-w-xl px-6">
          <h2 className="font-display text-2xl md:text-3xl text-ink mb-7">Find your next book.</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/books/" className="btn-caps btn-gold rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: 'Browse All Books' })}>Browse All Books</Link>
            <Link to="/start-here/" className="btn-caps btn-gold-outline rounded-xs px-6 py-3" onClick={() => trackEvent('homepage_cta_click', { label: 'Start Here', source: 'final-cta' })}>Start Here</Link>
          </div>
        </div>
      </section>
    </>
  );
}
