import StorefrontFilter from '../components/StorefrontFilter';
import { type PurchaseMarket } from '../lib/purchaseLinks';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import BookCover from '../components/BookCover';
import BookPurchasePanel from '../components/BookPurchasePanel';
import EmailStrip from '../components/EmailStrip';
import { fetchBooks, fetchReaderPhotos } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { getPurchaseOptions } from '../data/books';
import { getBookStatus } from '../lib/releaseStatus';
import { getBookstoreLocations } from '../lib/bookstoreDirectory';
import { buildPersonStructuredData } from '../components/PersonStructuredData';
import { canonicalUrl } from '../lib/url';

const description = 'Choose a book, language edition and retailer. Browse supplied purchase links and bookstore photographs; availability varies by country and store.';
function buildJsonLd() {
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'Where to Buy | Gaurav Mishra', description, url: canonicalUrl('/where-to-buy') },
    buildPersonStructuredData(),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Where to Buy', item: canonicalUrl('/where-to-buy') },
    ] },
  ] };
}

export default function WhereToBuy() {
  const { data: books, loading, error } = useSupabaseData(fetchBooks, []);
  const { data: photos, loading: storesLoading, error: storesError } = useSupabaseData(fetchReaderPhotos, []);
  const [params, setParams] = useSearchParams();
  const slug = params.get('book');
  const market: PurchaseMarket = params.get('market') === 'India' ? 'India' : params.get('market') === 'Singapore' ? 'Singapore' : 'All';
  const selected = books?.find(book => book.slug === slug);
  const shownBooks = slug ? (selected ? [selected] : []) : (books ?? []).filter(book => getPurchaseOptions(book).length > 0);
  const locations = getBookstoreLocations((photos ?? []).filter(photo => !slug || photo.bookTitle === selected?.title));
  return (
    <>
      <Seo title="Where to Buy | Gaurav Mishra" description={description} path="/where-to-buy" jsonLd={buildJsonLd()} />
      <section className="bg-ink bg-grain text-ivory">
        <div className="hairline-solid w-full opacity-30" />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <p className="eyebrow text-gold-lt mb-4">Buy the Books</p>
          <h1 className="font-display text-4xl md:text-5xl mb-4">Where to Buy</h1>
          <p className="text-ivory/75 max-w-2xl mx-auto leading-relaxed">Choose a book, edition and retailer. Availability may vary by country and store.</p>
        </div>
      </section>
      {loading && <p className="py-16 text-center text-muted">Loading…</p>}
      {error && <p className="py-16 text-center text-rose">Couldn't load books. Please try again shortly.</p>}
      {!loading && !error && (
        <Section tone="light" containerSize="wide">
          <SectionHeading eyebrow="Buy Online" title="Find your edition" />
          <div className="max-w-xl mx-auto mb-10">
            <label htmlFor="purchase-book" className="block text-sm text-ink mb-2">Book and language edition</label>
            <select id="purchase-book" value={selected?.slug ?? ''} onChange={event => {
              const next = new URLSearchParams(params);
              if (event.target.value) next.set('book', event.target.value); else next.delete('book');
              setParams(next);
            }} className="w-full rounded-sm border border-gold/40 bg-ivory text-ink p-3">
              <option value="">All books with retailer links</option>
              {(books ?? []).map(book => <option key={book.id} value={book.slug}>{book.title} — {book.language}</option>)}
            </select>
            <p className="text-sm text-ink mt-5 mb-2">Shop by storefront</p>
            <StorefrontFilter value={market} onChange={value => {
              const next = new URLSearchParams(params);
              if (value === 'All') next.delete('market'); else next.set('market', value);
              setParams(next);
            }} />
            <p className="text-sm text-muted">These choices identify retailer websites. Delivery and stock depend on the retailer.</p>
          </div>
          {slug && !selected && <p role="status" className="text-center text-muted">This edition could not be found. <Link to="/where-to-buy/" className="underline text-gold-text">Browse all purchase options</Link>.</p>}
          {!slug && !shownBooks.length && <p role="status" className="text-center text-muted">Retailer links will be added when confirmed. <Link to="/books/" className="underline text-gold-text">Explore the books</Link>.</p>}
          <div className="space-y-8">
            {shownBooks.map(book => (
              <article key={book.id} aria-label={book.title} data-purchase-book={book.slug} className="rounded-md border border-gold/20 bg-ivory p-5 sm:p-8 grid gap-8 md:grid-cols-[150px_1fr]">
                <div className="flex justify-center"><BookCover {...book} size="sm" href={`/books/${book.slug}/`} /></div>
                <div className="min-w-0">
                  <p className="eyebrow text-gold-text mb-2">{book.language} · {getBookStatus(book).publicLabel}</p>
                  <h2 className="font-display text-2xl text-ink mb-5"><Link to={`/books/${book.slug}/`}>{book.title}</Link></h2>
                  <BookPurchasePanel book={book} market={market} tone="light" className="text-ink" />
                  <Link to={`/books/${book.slug}/`} className="inline-block text-sm text-gold-text underline underline-offset-4 mt-5 py-2">Explore the Book</Link>
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}
      <Section tone="cream" containerSize="wide">
        <SectionHeading eyebrow="Find in Bookstores" title="Bookstore photographs" />
        <p className="text-center text-sm text-muted max-w-xl mx-auto -mt-6 mb-10">Bookstore stock can change. Please contact the store before visiting.</p>
        {storesLoading ? <p className="text-center text-muted">Loading bookstores…</p> : storesError ? <p role="status" className="text-center text-muted">Bookstore information is temporarily unavailable. Please try again later.</p> : !locations.length ? <p className="text-center text-muted">{selected ? 'No bookstore location has been confirmed for this edition.' : 'Retail availability has not yet been confirmed for this location.'}</p> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map(location => (
              <figure key={`${location.city}:${location.name}`} className="rounded-md border border-gold/20 bg-ivory overflow-hidden">
                <div className="h-48 flex items-center justify-center p-3"><img src={location.photo.imageSrc} alt={location.photo.caption} className="max-h-full max-w-full object-contain" loading="lazy" /></div>
                <figcaption className="border-t border-gold/15 p-5 text-center">
                  <h3 className="font-display text-lg text-ink mb-2">{location.name}</h3>
                  {location.city && <p className="text-sm text-gold-text mb-2">{location.city}</p>}
                  {location.books.length > 0 && <p className="text-sm text-muted">Photographed here: {location.books.join('; ')}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Section>
      <EmailStrip heading="Join the Reader Circle" subheading="Receive new-book news, reading notes and occasional extras." />
    </>
  );
}
