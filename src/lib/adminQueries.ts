import type { Book } from '../data/books';
import { getBookStatus } from './releaseStatus';
import { normalizeBookText } from './bookText';
import { supabase } from './supabase';

export interface AdminBookRow {
  id: string;
  slug: string;
  title: string;
  title_html: string | null;
  subtitle: string | null;
  author: string;
  tagline: string;
  synopsis: string;
  genre: 'Fiction' | 'Memoir' | 'Devotional';
  categories: string[] | null;
  language: 'English' | 'Hindi';
  status: 'published' | 'upcoming' | 'preorder';
  gradient: string;
  text_on_dark: boolean;
  image_src: string | null;
  image_width: number | null;
  image_height: number | null;
  book_website: string | null;
  buy_links: Book['buyLinks'];
  sort_order: number;
  release_date: string | null;
  amazon_in_url: string | null;
  amazon_us_url: string | null;
  kindle_url: string | null;
  paperback_url: string | null;
  shopify_url: string | null;
  shopee_url: string | null;
  lazada_url: string | null;
  goodreads_url: string | null;
  featured: boolean;
  milestone_sales_count: number | null;
  milestone_month_label: string | null;
  milestone_store_count: number | null;
  original_language: string | null;
  translated_titles: Record<string, string> | null;
  author_note: string | null;
  isbn10: string | null;
  isbn13: string | null;
  page_count: number | null;
  formats: { name: string; url?: string }[] | null;
  sample_url: string | null;
  trailer_url: string | null;
  themes: string[] | null;
  reading_audience: string | null;
  seo_title: string | null;
  seo_description: string | null;
}

export async function fetchAdminBooks(): Promise<AdminBookRow[]> {
  const { data, error } = await supabase.from('authorgaurav_books').select('*').order('sort_order', { nullsFirst: false }).order('release_date', { ascending: false, nullsFirst: false }).order('slug');
  if (error) throw error;
  return data as AdminBookRow[];
}

export async function saveBook(book: Partial<AdminBookRow>): Promise<void> {
  const computed = getBookStatus({ releaseDate: book.release_date ?? undefined, buyLinks: book.buy_links ?? [] });
  // Maintain the legacy column for old clients; the public UI never reads it.
  book = { ...book, tagline: book.tagline === undefined ? undefined : normalizeBookText(book.tagline),
    ...(!computed.isUnknown ? { status: computed.isPublished ? 'published' : computed.isPreorder ? 'preorder' : 'upcoming' } : {}) };

  const { error } = book.id
    ? await supabase.from('authorgaurav_books').update(book).eq('id', book.id)
    : await supabase.from('authorgaurav_books').insert(book);
  if (error) throw error;
}

export async function deleteBook(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_books').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminTestimonialRow {
  id: string;
  book_id: string | null;
  quote: string;
  name: string;
  source: string | null;
  source_url: string | null;
  date: string | null;
  verified: boolean;
  featured: boolean;
  sort_order: number;
  author_reply: string | null;
}

export async function fetchAdminTestimonials(): Promise<AdminTestimonialRow[]> {
  const { data, error } = await supabase.from('authorgaurav_testimonials').select('*').order('sort_order');
  if (error) throw error;
  return data as AdminTestimonialRow[];
}

export async function saveTestimonial(row: Partial<AdminTestimonialRow>): Promise<void> {
  const { error } = row.id
    ? await supabase.from('authorgaurav_testimonials').update(row).eq('id', row.id)
    : await supabase.from('authorgaurav_testimonials').insert(row);
  if (error) throw error;
}

export async function deleteTestimonial(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_testimonials').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminTestimonialSubmissionRow {
  id: string;
  book_id: string | null;
  name: string;
  email: string;
  quote: string;
  status: 'pending' | 'approved' | 'rejected';
  author_reply: string | null;
  created_at: string;
}

export async function fetchTestimonialSubmissions(): Promise<AdminTestimonialSubmissionRow[]> {
  const { data, error } = await supabase
    .from('authorgaurav_testimonial_submissions')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as AdminTestimonialSubmissionRow[];
}

/** Promotes a pending submission into the public "What Readers Say" table, carrying the author's reply along. */
export async function approveTestimonialSubmission(submission: AdminTestimonialSubmissionRow, replyText: string): Promise<void> {
  const reply = replyText.trim() || null;

  const { error: insertError } = await supabase.from('authorgaurav_testimonials').insert({
    book_id: submission.book_id,
    quote: submission.quote,
    name: submission.name,
    source: 'Verified Reader',
    featured: false,
    sort_order: 0,
    author_reply: reply,
  });
  if (insertError) throw insertError;

  const { error: updateError } = await supabase
    .from('authorgaurav_testimonial_submissions')
    .update({ status: 'approved', author_reply: reply })
    .eq('id', submission.id);
  if (updateError) throw updateError;
}

export async function rejectTestimonialSubmission(id: string, replyText: string): Promise<void> {
  const { error } = await supabase
    .from('authorgaurav_testimonial_submissions')
    .update({ status: 'rejected', author_reply: replyText.trim() || null })
    .eq('id', id);
  if (error) throw error;
}

export interface AdminBlogPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string | null;
  category: 'Writing Craft' | 'Behind the Books' | 'Spiritual Reflections' | 'Book Updates';
  gradient: string;
  read_time: string;
  published_at: string;
  related_link: string | null;
}

export async function fetchAdminBlogPosts(): Promise<AdminBlogPostRow[]> {
  const { data, error } = await supabase.from('authorgaurav_blog_posts').select('*').order('published_at', { ascending: false });
  if (error) throw error;
  return data as AdminBlogPostRow[];
}

export async function saveBlogPost(row: Partial<AdminBlogPostRow>): Promise<void> {
  const { error } = row.id
    ? await supabase.from('authorgaurav_blog_posts').update(row).eq('id', row.id)
    : await supabase.from('authorgaurav_blog_posts').insert(row);
  if (error) throw error;
}

export async function deleteBlogPost(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_blog_posts').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminNewsItemRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Release' | 'Event' | 'Press' | 'Announcement';
  gradient: string;
  published_at: string;
}

export async function fetchAdminNewsItems(): Promise<AdminNewsItemRow[]> {
  const { data, error } = await supabase.from('authorgaurav_news_items').select('*').order('published_at', { ascending: false });
  if (error) throw error;
  return data as AdminNewsItemRow[];
}

export async function saveNewsItem(row: Partial<AdminNewsItemRow>): Promise<void> {
  const { error } = row.id
    ? await supabase.from('authorgaurav_news_items').update(row).eq('id', row.id)
    : await supabase.from('authorgaurav_news_items').insert(row);
  if (error) throw error;
}

export async function deleteNewsItem(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_news_items').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminEventRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  event_date: string;
  event_time: string | null;
  timezone: string | null;
  location: string | null;
  mode: 'Online' | 'In-Person' | 'Hybrid';
  event_type: 'Launch' | 'School' | 'Literary' | 'Interview' | 'Book Club' | 'Online' | 'Other';
  registration_url: string | null;
  featured: boolean;
}

export async function fetchAdminEvents(): Promise<AdminEventRow[]> {
  const { data, error } = await supabase.from('authorgaurav_events').select('*').order('event_date', { ascending: false });
  if (error) throw error;
  return data as AdminEventRow[];
}

export async function saveEvent(row: Partial<AdminEventRow>): Promise<void> {
  const { error } = row.id
    ? await supabase.from('authorgaurav_events').update(row).eq('id', row.id)
    : await supabase.from('authorgaurav_events').insert(row);
  if (error) throw error;
}

export async function deleteEvent(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_events').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminReaderPhotoRow {
  id: string;
  image_src: string;
  reader_name: string | null;
  caption: string | null;
  book_id: string | null;
  kind: 'reader' | 'bookstore';
  sort_order: number;
  created_at: string;
}

export async function fetchAdminReaderPhotos(): Promise<AdminReaderPhotoRow[]> {
  const { data, error } = await supabase.from('authorgaurav_reader_photos').select('*').order('sort_order');
  if (error) throw error;
  return data as AdminReaderPhotoRow[];
}

export async function saveReaderPhoto(row: Partial<AdminReaderPhotoRow>): Promise<void> {
  const { error } = row.id
    ? await supabase.from('authorgaurav_reader_photos').update(row).eq('id', row.id)
    : await supabase.from('authorgaurav_reader_photos').insert(row);
  if (error) throw error;
}

export async function deleteReaderPhoto(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_reader_photos').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminBookCategoryRow {
  id: string;
  label: string;
  nav_label: string | null;
  tag: string;
  sort_order: number;
}

export async function fetchAdminBookCategories(): Promise<AdminBookCategoryRow[]> {
  const { data, error } = await supabase.from('authorgaurav_book_categories').select('*').order('sort_order');
  if (error) throw error;
  return data as AdminBookCategoryRow[];
}

export async function saveBookCategory(row: Partial<AdminBookCategoryRow>): Promise<void> {
  const { error } = row.id
    ? await supabase.from('authorgaurav_book_categories').update(row).eq('id', row.id)
    : await supabase.from('authorgaurav_book_categories').insert(row);
  if (error) throw error;
}

export async function deleteBookCategory(id: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_book_categories').delete().eq('id', id);
  if (error) throw error;
}

export interface AdminSubscriberRow {
  id: string;
  email: string;
  name: string | null;
  source: string | null;
  genre_preference: string | null;
  created_at: string;
}

export async function fetchSubscribers(): Promise<AdminSubscriberRow[]> {
  const { data, error } = await supabase.from('authorgaurav_newsletter_subscribers').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as AdminSubscriberRow[];
}

export interface AdminContactMessageRow {
  id: string;
  name: string;
  email: string;
  message: string;
  join_circle: boolean;
  status: string;
  created_at: string;
}

export async function fetchContactMessages(): Promise<AdminContactMessageRow[]> {
  const { data, error } = await supabase.from('authorgaurav_contact_messages').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as AdminContactMessageRow[];
}

export async function setContactMessageStatus(id: string, status: string): Promise<void> {
  const { error } = await supabase.from('authorgaurav_contact_messages').update({ status }).eq('id', id);
  if (error) throw error;
}

export interface AdminAnalyticsEventRow {
  id: string;
  event_name: string;
  properties: Record<string, string | number | boolean | null> | null;
  path: string | null;
  created_at: string;
}

/** RLS on authorgaurav_analytics_events restricts SELECT to rows readable
 * only when auth.uid() is in the admins table — same pattern as every
 * other admin-only table — so this only ever returns real data when called
 * from an authenticated admin session (see useAdminSession). */
export async function fetchAnalyticsEvents(sinceDays: number): Promise<AdminAnalyticsEventRow[]> {
  const since = new Date(Date.now() - sinceDays * 24 * 60 * 60 * 1000).toISOString();
  const { data, error } = await supabase
    .from('authorgaurav_analytics_events')
    .select('*')
    .gte('created_at', since)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as AdminAnalyticsEventRow[];
}
