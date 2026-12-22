import { useState } from 'react';
import StorefrontFilter from './StorefrontFilter';
import { getPurchaseOptions, type Book } from '../data/books';
import RetailerButton from './RetailerButton';
import FormatBadge from './FormatBadge';
import { getBookStatus, isRealRetailerUrl } from '../lib/releaseStatus';
import { purchaseDetails, purchaseMarketplace, type PurchaseMarket } from '../lib/purchaseLinks';

interface BookPurchasePanelProps {
  book: Book;
  variant?: 'solid' | 'outline';
  className?: string;
  /** Extra class(es) applied only to the real, working retailer link — e.g. the Shadow Code red glow. */
  buttonClassName?: string;
  tone?: 'book' | 'light';
  compact?: boolean;
  market?: PurchaseMarket;
}

/** Retailer buttons + confirmed format badges for a book — used in the hero
 * and reusable anywhere else a book's purchase options need to appear.
 * Buy options come from `getPurchaseOptions`, the same helper BookCarousel and
 * BookCard use, so every page shows the same real (non-placeholder)
 * options for a given book. */
export default function BookPurchasePanel({ book, variant = 'solid', className = '', buttonClassName, tone = 'book', compact = false, market }: BookPurchasePanelProps) {
  const [localMarket, setLocalMarket] = useState<PurchaseMarket>('All');
  const selectedMarket = market ?? localMarket;
  const allOptions = getPurchaseOptions(book);
  const buyOptions = allOptions.filter(option => selectedMarket === 'All' || purchaseMarketplace(option.href) === selectedMarket);
  const renderOptions = (options: typeof buyOptions, label: string) => <ul aria-label={label} className="space-y-3">
    {options.map(opt => {
      const details = purchaseDetails(book, opt);
      return <li key={opt.href} className="flex flex-wrap items-center justify-between gap-3 border-b border-current/15 pb-3">
        <span className="text-sm">{details.format}{details.marketplace ? ` · ${details.marketplace} storefront` : ''}</span>
        <RetailerButton label={opt.label} href={opt.href} variant={variant} className={buttonClassName} bookTitle={book.title} bookSlug={book.slug} />
      </li>;
    })}
  </ul>;
  const status = getBookStatus(book);

  return (
    <div className={className}>
      {allOptions.length > 0 && market === undefined && <StorefrontFilter value={selectedMarket} onChange={setLocalMarket} />}
      {buyOptions.length > 0 ? <>
        {renderOptions(compact ? buyOptions.slice(0, 1) : buyOptions, 'Purchase options')}
        {compact && buyOptions.length > 1 && <details key={selectedMarket} className="mt-2">
          <summary className="cursor-pointer py-3 text-sm underline underline-offset-4">More retailers ({buyOptions.length - 1})</summary>
          {renderOptions(buyOptions.slice(1), 'Additional purchase options')}
        </details>}
        <p className="text-sm leading-relaxed mt-3">Check the retailer for stock, price and delivery to your address.</p>
      </> : <p role="status" className="text-sm leading-relaxed">{allOptions.length > 0 ? `No ${selectedMarket} storefront link has been supplied for this edition. Choose All retailers to see the other supplied links.` : status.isPublished ? 'Retailer links for this edition have not yet been confirmed.' : status.isUpcoming ? 'Coming Soon. Purchase details will be added when confirmed.' : 'Publication and purchase details will be added when confirmed.'}</p>}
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
