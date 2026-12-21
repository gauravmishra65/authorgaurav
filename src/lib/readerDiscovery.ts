import type { Book } from '../data/books';
import { getBookStatus, sortBooksByReleaseDate } from './releaseStatus';

/** Public reading groups map existing editorial tags; they do not change stored genres. */
export const readerGroups = ['All', 'Fiction', 'Thrillers', 'Love & Relationships', 'Spiritual', 'Life & Growth', 'Upcoming'] as const;
export type ReaderGroup = typeof readerGroups[number];
const aliases: Record<string, ReaderGroup> = {
  Thriller: 'Thrillers', Romance: 'Love & Relationships', Devotional: 'Spiritual',
  Memoir: 'Life & Growth', 'Personal Growth': 'Life & Growth', 'Career Development': 'Life & Growth',
};
export function resolveReaderGroup(value: string | null): ReaderGroup {
  return readerGroups.find(group => group === value) ?? aliases[value ?? ''] ?? 'All';
}
export function matchesReaderGroup(book: Book, group: ReaderGroup, now = new Date()): boolean {
  const tags = book.categories ?? [];
  switch (group) {
    case 'All': return true;
    case 'Upcoming': return getBookStatus(book, [], now).isUpcoming;
    case 'Thrillers': return tags.includes('Thriller');
    case 'Love & Relationships': return tags.includes('Romance');
    case 'Spiritual': return book.genre === 'Devotional' || tags.includes('Devotional');
    case 'Life & Growth': return book.genre === 'Memoir' || tags.some(tag => ['Memoir', 'Personal Growth', 'Career Development'].includes(tag));
    // A specific nonfiction tag takes precedence over the legacy broad Fiction field.
    case 'Fiction': return tags.some(tag => ['Fiction', 'Thriller', 'Romance'].includes(tag)) ||
      (book.genre === 'Fiction' && !tags.some(tag => ['Memoir', 'Devotional', 'Personal Growth', 'Career Development'].includes(tag)));
  }
}
export const readerPaths: { mood: string; question: string; description: string; group: ReaderGroup; preferred: string; cta: string }[] = [
  { mood: 'Suspense & Mystery', question: 'I want something suspenseful.', description: 'Stories built around secrets, crime, technology and difficult choices.', group: 'Thrillers', preferred: 'the-shadow-code', cta: 'Explore the Thriller' },
  { mood: 'Love & Relationships', question: 'I want a story about people and relationships.', description: 'Contemporary stories about connection, distance, love and the choices people make.', group: 'Love & Relationships', preferred: 'offbeat-love', cta: 'Explore Love Stories' },
  { mood: 'Faith & Reflection', question: 'I want something spiritual.', description: 'Accessible devotional reading for reflection, understanding and everyday practice.', group: 'Spiritual', preferred: 'vishnu-sahasranama', cta: 'Explore Spiritual Books' },
  { mood: 'Life & Personal Growth', question: 'I want something reflective.', description: 'Personal journeys, friendship and practical reading for life and work.', group: 'Life & Growth', preferred: 'journey-of-grace', cta: 'Explore Reflective Reading' },
];
export function getPathRecommendation(books: Book[], path: typeof readerPaths[number], now = new Date()): Book | undefined {
  const matching = sortBooksByReleaseDate(books.filter(book => matchesReaderGroup(book, path.group, now)));
  const published = matching.filter(book => getBookStatus(book, [], now).isPublished);
  return published.find(book => book.slug === path.preferred) ?? published[0] ?? matching.find(book => book.slug === path.preferred) ?? matching[0];
}
export function readerGroupHref(group: ReaderGroup): string {
  return group === 'All' ? '/books/' : `/books/?category=${encodeURIComponent(group)}`;
}
