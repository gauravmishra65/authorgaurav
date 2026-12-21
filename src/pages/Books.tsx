import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { getBookStatus } from '../lib/releaseStatus';
import Seo from '../components/Seo';
import BookSearch from '../components/BookSearch';
import BookFilters from '../components/BookFilters';
import BookGrid from '../components/BookGrid';
import EmailStrip from '../components/EmailStrip';
import WhereToBuyButton from '../components/WhereToBuyButton';
import { fetchBooks, fetchBookCategories } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';

export default function Books() {
  const { data: books, loading, error } = useSupabaseData(fetchBooks, []);
  const { data: categories } = useSupabaseData(fetchBookCategories, []);
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(categoryParam ?? 'All');

  // Clicking a different Nav "Books" dropdown link (e.g. /books?category=Romance
  // after already being on /books?category=Thriller) changes the URL but
  // doesn't remount this component, so the useState initializer above only
  // ever runs once — without this, the filter stays stuck on whichever
  // category was selected first. Re-sync during render (React's recommended
  // way to adjust state from a changed prop) whenever the URL's own category
  // actually changes, rather than a useEffect + setState.
  const [prevCategoryParam, setPrevCategoryParam] = useState(categoryParam);
  if (categoryParam !== prevCategoryParam) {
    setPrevCategoryParam(categoryParam);
    setCategory(categoryParam ?? 'All');
  }
  // Now a real pill toggle (see the Status row below) — still honors the Nav
  // "Upcoming Books" dropdown link (`/books?status=Upcoming`) on initial load.
  const [status, setStatus] = useState(searchParams.get('status') === 'Upcoming' ? 'Upcoming' : 'All');
  const [language, setLanguage] = useState<'All' | 'English' | 'Hindi'>('All');

  const categoryOptions = ['All', ...(categories?.map((c) => c.label) ?? [])];

  const filtered = useMemo(() => {
    if (!books) return [];
    const tag = category === 'All' ? null : categories?.find((c) => c.label === category)?.tag;
    return books.filter((b) => {
      if (query && !b.title.toLowerCase().includes(query.toLowerCase())) return false;
      if (tag && !(b.categories?.includes(tag) ?? b.genre === tag)) return false;
      if (status === 'Upcoming' && !getBookStatus(b).isUpcoming) return false;
      if (language !== 'All' && b.language !== language) return false;
      return true;
    });
  }, [books, categories, query, category, status, language]);

  return (
    <>
      <Seo
        title="Books by Gaurav Mishra: Romance, Thriller, Memoir & Devotional"
        description="Browse every book by Gaurav Mishra, including Offbeat Love, Shadow Code, A Journey of Grace, and devotional works in Hindi. Buy on Amazon, Flipkart, and Kindle."
      />

      <section className="bg-ink bg-grain text-ivory">
        <div className="hairline-solid w-full opacity-30" />
        <div className="mx-auto max-w-5xl px-6 py-10 text-center">
          <p className="eyebrow text-gold-lt mb-4">The Catalog</p>
          <h1 className="font-display text-4xl md:text-5xl mb-4">Books by Gaurav Mishra</h1>
          <p className="text-ivory/75 max-w-2xl mx-auto leading-relaxed mb-8">
            Thrillers, contemporary fiction, spiritual books and reflective writing. Browse by interest, language or publication status.
          </p>
          <WhereToBuyButton source="books" />
        </div>
      </section>

      {loading && <p className="py-16 text-center text-muted">Loading books…</p>}
      {error && <p className="py-16 text-center text-rose">Couldn't load books: {error}</p>}

      {books && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-center gap-6 mb-12">
            <BookSearch value={query} onChange={setQuery} />
            <BookFilters label="Filter by genre" options={categoryOptions} value={category} onChange={setCategory} />
            <BookFilters label="Filter by status" options={['All', 'Upcoming'] as const} value={status} onChange={setStatus} />
            <BookFilters label="Filter by language" options={['All', 'English', 'Hindi'] as const} value={language} onChange={setLanguage} />
          </div>

          <BookGrid books={filtered} source="books-grid" showRetailerButtons={false} />
        </section>
      )}

      {/* MICROSITES */}
      <section className="bg-ink-soft bg-grain text-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="text-center mb-10">
            <p className="eyebrow text-gold-lt mb-3">Explore the Dedicated Worlds</p>
            <h2 className="font-display text-2xl md:text-3xl">Two books, two microsites</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <a href="https://off-beat-love.com" target="_blank" rel="noopener noreferrer"
              className="group rounded-md border border-gold/25 bg-ink p-8 text-center transition-all hover:-translate-y-1 hover:border-gold/50">
              <p className="font-display text-xl mb-2 group-hover:text-gold-lt transition-colors">Offbeat Love</p>
              <p className="text-sm text-ivory/70 mb-4">Visit the dedicated site for music, extras, and the world of the novel.</p>
              <span className="inline-flex items-center gap-1.5 label-caps text-gold-lt">off-beat-love.com <ExternalLink size={16} /></span>
            </a>
            <a href="https://the-shadow-code.com" target="_blank" rel="noopener noreferrer"
              className="group rounded-md border border-gold/25 bg-ink p-8 text-center transition-all hover:-translate-y-1 hover:border-gold/50">
              <p className="font-display text-xl mb-2 group-hover:text-gold-lt transition-colors">Shadow Code</p>
              <p className="text-sm text-ivory/70 mb-4">Visit the dedicated site for behind-the-scenes and the world of the thriller.</p>
              <span className="inline-flex items-center gap-1.5 label-caps text-gold-lt">the-shadow-code.com <ExternalLink size={16} /></span>
            </a>
          </div>
        </div>
      </section>

      <EmailStrip />

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">Want a taste before you buy?</h2>
        <p className="text-muted mb-7 max-w-lg mx-auto">Read a sample where one's available, or see what other readers think before you choose.</p>
        <Link to="/readers/" className="btn-caps btn-gold inline-flex items-center gap-2 rounded-xs px-6 py-3">
          Browse Samples <ArrowRight size={16} />
        </Link>
        <p className="mt-6">
          <Link to="/testimonials/" className="label-caps text-gold-text hover:text-ink transition-colors">Read Reviews &amp; Share Your Feedback</Link>
        </p>
      </section>
    </>
  );
}
