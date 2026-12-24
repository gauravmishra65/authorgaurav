import Seo from '../components/Seo';
import BlogPreview from '../components/BlogPreview';
import HomeReaderReviews from '../components/HomeReaderReviews';
import HomeHero from '../components/HomeHero';
import BookCarousel from '../components/BookCarousel';
import HomeReadingPaths from '../components/HomeReadingPaths';
import HomeAuthor from '../components/HomeAuthor';
import HomeNewsletter from '../components/HomeNewsletter';
import BookFairAnnouncement from '../components/BookFairAnnouncement';
import { fetchBooks } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { buildPersonStructuredData } from '../components/PersonStructuredData';
import { SITE_URL } from '../lib/url';
import { getFeaturedBook, getLatestPublishedBook } from '../lib/releaseStatus';

export default function Home() {
  const { data: books, loading } = useSupabaseData(fetchBooks, []);
  const latestBook = books ? getLatestPublishedBook(books) : undefined;
  const featuredBook = books ? getFeaturedBook(books) ?? latestBook : undefined;
  const primaryBook = latestBook ?? featuredBook;
  const secondaryBook = featuredBook?.id !== primaryBook?.id ? featuredBook : undefined;
  return <div className="home-editorial">
    <Seo title="Gaurav Mishra | Author of Shadow Code, Offbeat Love and Spiritual Books" description="Explore books by Gaurav Mishra, including the techno-financial thriller Shadow Code, contemporary fiction and accessible spiritual books in Hindi and English." jsonLd={{ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', name: 'Gaurav Mishra', url: `${SITE_URL}/` }, buildPersonStructuredData()] }} />
    <HomeHero primaryBook={primaryBook} secondaryBook={secondaryBook} isLatestRelease={Boolean(latestBook)} loading={loading} />
    <BookFairAnnouncement />
    {books && <BookCarousel books={books} />}
    <HomeReadingPaths />
    <HomeAuthor />
    <HomeReaderReviews />
    <BlogPreview />
    <HomeNewsletter />
  </div>;
}
