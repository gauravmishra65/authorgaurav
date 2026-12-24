import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getBookStatus } from '../lib/releaseStatus';
import { readerPaths, getPathRecommendation, readerGroupHref } from '../lib/readerDiscovery';
import Seo from '../components/Seo';
import BookCover from '../components/BookCover';
import NewsletterForm from '../components/NewsletterForm';
import StartHereLatestBooks from '../components/StartHereLatestBooks';
import { fetchBooks } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { trackEvent } from '../lib/analytics';

export default function StartHere() {
  const { data: books, loading, error } = useSupabaseData(fetchBooks, []);
  useEffect(() => { trackEvent('start_here_view'); }, []);
  return (
    <>
      <Seo title="Start Here: New Reader's Guide | Gaurav Mishra" description="Explore Gaurav Mishra’s four latest published books with short summaries, then choose a reading mood: suspense, relationships, faith or personal growth." path="/start-here" />
      <section className="bg-ink bg-grain text-ivory">
        <div className="hairline-solid w-full opacity-30" />
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="eyebrow text-gold-lt mb-4">New Here?</p>
          <h1 className="font-display text-4xl md:text-5xl mb-4">Where should you start?</h1>
          <p className="text-ivory/75 max-w-2xl mx-auto leading-relaxed">Begin with the latest books, or find a story that speaks to your mood.</p>
        </div>
      </section>
      {loading && <p className="py-16 text-center text-muted">Loading…</p>}
      {error && <p className="py-16 text-center text-rose">Couldn't load books. Please try again shortly.</p>}
      {books && <StartHereLatestBooks books={books} />}
      {books && (
        <section aria-label="Choose a reading mood" className="mx-auto max-w-6xl px-6 py-16">
          <div className="text-center mb-10"><p className="eyebrow text-gold-text mb-3">Follow your curiosity</p><h2 className="font-display text-3xl md:text-4xl text-ink">Or choose a reading mood.</h2></div>
          <div className="grid gap-8 md:grid-cols-2">
            {readerPaths.map(path => {
              const book = getPathRecommendation(books, path);
              const status = book ? getBookStatus(book) : undefined;
              const onBookClick = () => {
                trackEvent('start_here_category', { mood: path.mood });
                trackEvent('start_here_book_click', { book: book?.slug, mood: path.mood });
              };
              return (
                <article key={path.group} className="content-card p-6 sm:p-8 flex flex-col" aria-label={path.mood}>
                  <p className="eyebrow text-gold-text mb-3">{path.mood}</p>
                  <h2 className="font-display text-2xl text-ink mb-3">{path.question}</h2>
                  <p className="text-muted leading-relaxed mb-8">{path.description}</p>
                  {book && (
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
                      <div className="shrink-0"><BookCover {...book} size="sm" href={`/books/${book.slug}/`} onClick={onBookClick} /></div>
                      <div className="text-center sm:text-left">
                        <p className="text-sm text-muted mb-2">A place to start · {book.language}</p>
                        <h3 className="font-display text-xl text-ink mb-3">{book.title}</h3>
                        <p className="text-sm text-muted leading-relaxed mb-4">{book.tagline}</p>
                        {!status?.isPublished && <p className="text-sm text-muted mb-4">{status?.publicLabel}</p>}
                        <Link to={`/books/${book.slug}/`} onClick={onBookClick} className="label-caps text-2xs text-gold-text underline underline-offset-4 inline-block py-2">{status?.isPublished ? path.cta : 'Explore the Book'}</Link>
                      </div>
                    </div>
                  )}
                  <Link to={readerGroupHref(path.group)} onClick={() => trackEvent('start_here_category', { mood: path.mood })} className="mt-auto border-t border-gold/20 pt-5 text-sm text-gold-text inline-flex items-center justify-between gap-3">Browse {path.group.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link>
                </article>
              );
            })}
          </div>
        </section>
      )}
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="font-display text-3xl text-ink mb-4">Still deciding?</h2>
          <p className="text-muted mb-8 max-w-lg mx-auto">Join the Reader Circle and hear about new books, reading notes and occasional extras.</p>
          <NewsletterForm id="start-here-signup" buttonLabel="Join the Reader Circle" source="start-here" showGenrePreference />
        </div>
      </section>
    </>
  );
}
