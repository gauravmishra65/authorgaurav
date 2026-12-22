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
import { fetchBooks } from '../lib/queries';
import { readerGroups, resolveReaderGroup, matchesReaderGroup } from '../lib/readerDiscovery';
import { useSupabaseData } from '../lib/useSupabaseData';
import { sortBooksByDisplayOrder } from '../lib/bookDisplayOrder';

export default function Books() {
  const { data: books, loading, error } = useSupabaseData(fetchBooks, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const category = resolveReaderGroup(searchParams.get('category'));
  const query = searchParams.get('q') ?? '';
  const status = searchParams.get('status') === 'Upcoming' ? 'Upcoming' : 'All';
  const language = ['English', 'Hindi'].includes(searchParams.get('language') ?? '') ? searchParams.get('language')! : 'All';
  const setFilter = (key: string, value: string, replace = false) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'All') next.set(key, value); else next.delete(key);
    if (key === 'category') next.delete('status');
    setSearchParams(next, { replace });
  };

  const filtered = useMemo(() => {
    if (!books) return [];
    return sortBooksByDisplayOrder(books).filter((b) => {
      if (query.trim() && !b.title.toLowerCase().includes(query.trim().toLowerCase())) return false;
      if (!matchesReaderGroup(b, category)) return false;
      if (status === 'Upcoming' && !getBookStatus(b).isUpcoming) return false;
      if (language !== 'All' && b.language !== language) return false;
      return true;
    });
  }, [books, query, category, status, language]);

  return (
    <>
      <Seo
        title="Books by Gaurav Mishra | Fiction, Faith & Life"
        description="Browse Gaurav Mishra’s books by interest, language or publication status. Find thrillers, love stories, spiritual reading and books about life and growth."
      />

      <section className="bg-ink bg-grain text-ivory">
        <div className="hairline-solid w-full opacity-30" />
        <div className="mx-auto max-w-5xl px-6 py-6 md:py-10 text-center">
          <p className="eyebrow text-gold-lt mb-2">The Catalog</p>
          <h1 className="font-display text-3xl md:text-5xl mb-3">Books by Gaurav Mishra</h1>
          <p className="text-ivory/75 max-w-2xl mx-auto leading-relaxed mb-4">
            Thrillers, contemporary fiction, spiritual books and reflective writing. Browse by interest, language or publication status.
          </p>
          <WhereToBuyButton source="books" />
        </div>
      </section>

      {loading && <p className="py-16 text-center text-muted">Loading books…</p>}
      {error && <p className="py-16 text-center text-rose">Couldn't load books: {error}</p>}

      {books && (
        <section className="mx-auto max-w-6xl px-6 py-6 md:py-10">
          <div className="flex flex-col items-center gap-3 mb-6">
            <BookSearch value={query} onChange={value => setFilter('q', value, true)} />
            <button type="button" aria-expanded={filtersOpen} aria-controls="book-filters" onClick={() => setFiltersOpen(open => !open)} className="md:hidden min-h-11 px-4 py-2 border border-gold/40 rounded-sm text-gold-text">{filtersOpen ? 'Hide filters' : 'Filters'}</button>
            <div id="book-filters" className={`${filtersOpen ? 'flex' : 'hidden'} md:flex flex-col items-center gap-3`}>
            <BookFilters label="Filter by interest" options={readerGroups} value={status === 'Upcoming' && category === 'All' ? 'Upcoming' : category} onChange={value => setFilter('category', value)} />
            <BookFilters label="Filter by language" options={['All', 'English', 'Hindi'] as const} value={language} onChange={value => setFilter('language', value)} />
            </div>
            <div className="text-center text-sm text-muted">
              <p role="status">{filtered.length} {filtered.length === 1 ? 'book' : 'books'}{category !== 'All' ? ` · ${category}` : ''}{language !== 'All' ? ` · ${language}` : ''}{status === 'Upcoming' && category !== 'All' ? ' · Upcoming' : ''}</p>
              {(query || category !== 'All' || language !== 'All' || status !== 'All') && <button type="button" onClick={() => setSearchParams({})} className="text-gold-text underline underline-offset-4 p-2">Clear filters</button>}
            </div>
          </div>

          <BookGrid books={filtered} source="books-grid" showRetailerButtons={false} />
        </section>
      )}

      {/* MICROSITES */}
      <section className="bg-ink-soft bg-grain text-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="text-center mb-10">
            <p className="eyebrow text-gold-lt mb-3">Explore the Dedicated Worlds</p>
            <h2 className="font-display text-2xl md:text-3xl">Explore the book websites</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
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
            <a href="https://zero-account.com/" target="_blank" rel="noopener noreferrer"
              className="group rounded-md border border-gold/25 bg-ink p-8 text-center transition-all hover:-translate-y-1 hover:border-gold/50">
              <p className="font-display text-xl mb-2 group-hover:text-gold-lt transition-colors">Zero Account</p>
              <p className="text-sm text-ivory/70 mb-4">Visit the dedicated website for Zero Account.</p>
              <span className="inline-flex items-center gap-1.5 label-caps text-gold-lt">zero-account.com <ExternalLink size={16} aria-hidden="true" /></span>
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
