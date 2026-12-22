import { trackEvent } from '../lib/analytics';
import { getPurchaseOptions, type Book } from '../data/books';
import { formatReleaseDate, getBookStatus, validReleaseDate } from '../lib/releaseStatus';

export default function ReleaseDetails({ book, className = '' }: { book: Book; className?: string }) {
  const status = getBookStatus(book);
  const options = getPurchaseOptions(book);
  return (
    <div className={`rounded-md border border-gold/25 bg-ink-soft p-6 sm:p-8 ${className}`}>
      <dl className="grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="label-caps text-2xs text-gold-lt/80 mb-1">Release Date</dt>
          <dd className="text-ivory">{validReleaseDate(book.releaseDate) ? formatReleaseDate(book.releaseDate) : 'Publication date to be confirmed'}</dd>
        </div>
        <div>
          <dt className="label-caps text-2xs text-gold-lt/80 mb-1">Publication Status</dt>
          <dd className="text-ivory">{status.publicLabel}</dd>
        </div>
        <div>
          <dt className="label-caps text-2xs text-gold-lt/80 mb-1">Retailers and Editions</dt>
          <dd className="text-ivory">
            {options.length ? <ul className="space-y-2">{options.map(option => (
              <li key={option.label + option.href}><a href={option.href} onClick={() => trackEvent('retailer_click', { book: book.slug, retailer: option.label, destination: new URL(option.href).hostname })} target="_blank" rel="noopener noreferrer" className="text-gold-lt underline underline-offset-2">{option.label}</a></li>
            ))}</ul> : 'Retailer availability has not been confirmed.'}
          </dd>
        </div>
      </dl>
    </div>
  );
}
