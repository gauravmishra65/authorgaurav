import { describe, expect, it } from 'vitest';
import { purchaseMarketplace } from './purchaseLinks';
describe('supplied retailer storefronts', () => {
  it.each([
    ['https://www.amazon.in/dp/EXAMPLE', 'India'],
    ['https://dl.flipkart.com/example', 'India'],
    ['https://www.amazon.sg/dp/EXAMPLE', 'Singapore'],
    ['https://shopee.sg/example', 'Singapore'],
    ['https://sg.shp.ee/example', 'Singapore'],
    ['https://www.amazon.com/dp/EXAMPLE', 'US'],
  ])('identifies %s without claiming delivery', (href, market) => expect(purchaseMarketplace(href)).toBe(market));
  it.each(['https://amazon.sg.example.com/book', 'https://example.com/?shop=amazon.in', 'https://amzn.to/unknown', 'invalid'])('leaves unconfirmed market unknown: %s', href => expect(purchaseMarketplace(href)).toBeUndefined());
});
