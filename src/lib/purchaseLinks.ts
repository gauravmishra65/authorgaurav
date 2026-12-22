import type { Book, BuyOption } from '../data/books';
import { isRealRetailerUrl } from './releaseStatus';

/** Normalize only equivalent URL syntax; keep query parameters and distinct editions. */
export function purchaseUrlKey(href: string): string {
  try { return new URL(href.trim()).href; } catch { return href.trim(); }
}
export function uniquePurchaseLinks(options: BuyOption[]): BuyOption[] {
  const seen = new Set<string>();
  return options.filter(option => {
    if (!option.label.trim() || !isRealRetailerUrl(option.href)) return false;
    const key = purchaseUrlKey(option.href);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
export type PurchaseMarket = 'All' | 'India' | 'Singapore';
/** Identifies the supplied storefront, never stock or delivery eligibility. */
export function purchaseMarketplace(href: string): string | undefined {
  let host: string;
  try { host = new URL(href).hostname.toLowerCase().replace(/^www\./, ''); } catch { return undefined; }
  if (['amazon.in', 'amzn.in', 'flipkart.com', 'dl.flipkart.com'].includes(host)) return 'India';
  if (['amazon.sg', 'shopee.sg', 'sg.shp.ee', 'lazada.sg', 'kinokuniya.com.sg', 'singapore.kinokuniya.com'].includes(host)) return 'Singapore';
  if (['amazon.com', 'amzn.com'].includes(host)) return 'US';
  return undefined;
}
export function purchaseDetails(book: Book, option: BuyOption): { format: string; marketplace?: string } {
  const same = (url?: string) => !!url && purchaseUrlKey(url) === purchaseUrlKey(option.href);
  const formats = new Set((book.formats ?? []).filter(format => same(format.url)).map(format => format.name.trim()).filter(Boolean));
  if (same(book.kindleUrl) || book.buyLinks.some(link => /^kindle$/i.test(link.label) && same(link.href))) formats.add('Kindle');
  if (same(book.paperbackUrl) || book.buyLinks.some(link => /^paperback$/i.test(link.label) && same(link.href))) formats.add('Paperback');
  const marketplace = purchaseMarketplace(option.href);
  return { format: [...formats].join(' / ') || 'See retailer for formats', marketplace };
}
