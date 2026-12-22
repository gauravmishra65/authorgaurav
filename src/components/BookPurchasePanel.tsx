import { getPurchaseOptions, type Book } from '../data/books';
import RetailerButton from './RetailerButton';
import FormatBadge from './FormatBadge';
import { getBookStatus, isRealRetailerUrl } from '../lib/releaseStatus';
import { purchaseDetails } from '../lib/purchaseLinks';

interface BookPurchasePanelProps {
  book: Book;
  variant?: 'solid' | 'outline';
  className?: string;
  /** Extra class(es) applied only to the real, working retailer link — e.g. the Shadow Code red glow. */
  buttonClassName?: string;
  tone?: 'book' | 'light';
}

/** Retailer buttons + confirmed format badges for a book — used in the hero
 * and reusable anywhere else a book's purchase options need to appear.
 * Buy options come from `getPurchaseOptions`, the same helper BookCarousel and
 * BookCard use, so every page shows the same real (non-placeholder)
 * options for a given book. */
export default function BookPurchasePanel({ book, variant = 'solid', className = '', buttonClassName, tone = 'book' }: BookPurchasePanelProps) {
  const buyOptions = getPurchaseOptions(book);
  const status = getBookStatus(book);

  return (
    <div className={className}>
      {buyOptions.length > 0 ? (
        <ul aria-label="Purchase options" className="space-y-3">
          {buyOptions.map(opt => {
            const details = purchaseDetails(book, opt);
            return <li key={opt.href} className="flex flex-wrap items-center justify-between gap-3 border-b border-current/15 pb-3">
              <span className="text-sm">{details.format}{details.marketplace ? ` · ${details.marketplace} storefront` : ''}</span>
              <RetailerButton label={opt.label} href={opt.href} variant={variant} className={buttonClassName} bookTitle={book.title} bookSlug={book.slug} />
            </li>;
          })}
        </ul>
      ) : <p className="text-sm leading-relaxed">{status.isPublished ? 'Retailer links for this edition have not yet been confirmed.' : status.isUpcoming ? 'Coming Soon. Purchase details will be added when confirmed.' : 'Publication and purchase details will be added when confirmed.'}</p>}
      {isRealRetailerUrl(book.goodreadsUrl) && <a href={book.goodreadsUrl} target="_blank" rel="noopener noreferrer" className={`inline-block text-sm underline underline-offset-4 py-3 ${tone === 'book' ? 'text-(--book-accent-text)' : 'text-gold-text'}`}>Read reviews on Goodreads</a>}
      {/* TODO_CONTENT: `formats` is empty for every book today — nothing renders until real formats are entered in /admin. */}
      {book.formats && book.formats.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {book.formats.map((f) => (
            <FormatBadge key={f.name} tone={tone === 'book' ? 'book' : undefined}>{f.name}</FormatBadge>
          ))}
        </div>
      )}
    </div>
  );
}
