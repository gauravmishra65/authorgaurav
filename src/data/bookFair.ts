import type { AuthorEvent } from './events';

// Appearance dates and stalls confirmed by the author on 24 December 2026.
// Fair venue: https://www.nbtindia.gov.in/ndwbf2027/international.aspx
export const bookFairAppearance: AuthorEvent = {
  id: 'world-book-fair-2027',
  slug: 'world-book-fair-2027',
  title: 'Book Signing & Launch — World Book Fair 2027',
  description: 'Meet Gaurav Mishra for book signing and launch appearances from 16–18 January 2027 at the Notion Press and Pan India stalls, New Delhi World Book Fair. Session times and stall numbers will be announced.',
  eventDate: '2027-01-16',
  endDate: '2027-01-18',
  location: 'Notion Press and Pan India stalls, Bharat Mandapam, New Delhi',
  mode: 'In-Person',
  eventType: 'Launch',
  featured: true,
};

export function isBookFairUpcoming(now = new Date()): boolean {
  // Keep the appearance current through its final day in New Delhi.
  return now.getTime() < Date.parse('2027-01-19T00:00:00+05:30');
}
