import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Download } from 'lucide-react';
import Seo from '../components/Seo';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import ReleaseDetails from '../components/ReleaseDetails';
import BookCover from '../components/BookCover';
import LanguageBadge from '../components/LanguageBadge';
import FormatBadge from '../components/FormatBadge';
import MediaTextDownload from '../components/MediaTextDownload';
import { getPurchaseOptions } from '../data/books';
import { fetchBooks, fetchReaderPhotos } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { trackEvent } from '../lib/analytics';
import { getLatestPublishedBook, getBookAvailabilityLabel, getBookStatus } from '../lib/releaseStatus';
import { AUTHOR_SHORT_BIO as shortBio, AUTHOR_MEDIUM_BIO as mediumBio, AUTHOR_LONG_BIO as longBio } from '../data/author';

const interviewTopics = [
  'Writing across genres: romance, thriller, memoir, and devotional texts under one name',
  'Founding WriteTogetherHub and building a community for new writers',
  'Making Hindi devotional texts (the Vishnu and Lalita Sahasranama) accessible to modern, younger readers',
  'The research and craft behind a techno-financial thriller (Shadow Code)',
];

// A genuine, verified press release, not a placeholder — Shadow Code (the
// English edition) is real, published, and currently sold through multiple
// real retailers (confirmed in Phase 4/6's purchase-link audit), so this
// describes an actual, current fact rather than an invented media mention.
const pressReleases = [
  {
    slug: 'the-shadow-code',
    heading: 'Shadow Code Now Available',
    body: "Gaurav Mishra's financial thriller Shadow Code is available through the retailers listed on its book page. The novel explores the intersection of money, technology and crime through a contemporary suspense story.",
  },
];

export default function Media() {
  const { hash } = useLocation();
  const { data: books, error } = useSupabaseData(fetchBooks, []);
  const { data: photos, error: photosError } = useSupabaseData(fetchReaderPhotos, []);
  const bookstorePhotos = (photos ?? []).filter(photo => photo.kind === 'bookstore');
  useEffect(() => {
    if (['#media-kit', '#media-assets', '#bookstores', '#media-contact'].includes(hash) && (photos || photosError) && (books || error)) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [hash, photos, photosError, books, error]);
  const currentRelease = books ? getLatestPublishedBook(books) : undefined;
  const covers = books?.filter((b) => b.imageSrc) ?? [];
  const availableReleases = pressReleases.filter(release => {
    const book = books?.find(item => item.slug === release.slug);
    return book && getBookStatus(book).isPublished && getPurchaseOptions(book).length > 0;
  });

  return (
    <>
      <Seo
        title="Media | Gaurav Mishra"
        description="Press resources, author biography, approved photography, book covers, and interview enquiries for Gaurav Mishra."
        path="/media"
      />

      <section className="bg-ink bg-grain text-ivory">
        <div className="hairline-solid w-full opacity-30" />
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <p className="eyebrow text-gold-lt mb-4">Press Kit</p>
          <h1 className="font-display text-4xl md:text-5xl mb-4">Media &amp; Press</h1>
          <p className="text-ivory/75 max-w-2xl mx-auto leading-relaxed">
            Author biographies, book information, approved images and media resources for interviews, features and event coverage.
          </p>
        </div>
      </section>

      <nav aria-label="Media sections" className="flex flex-wrap justify-center gap-x-6 gap-y-1 px-6 py-4 bg-cream text-gold-text text-sm">
        <a href="#media-kit" className="py-3 underline underline-offset-4">Biography</a>
        <a href="#media-assets" className="py-3 underline underline-offset-4">Photos &amp; covers</a>
        {(bookstorePhotos.length > 0 || photosError) && <a href="#bookstores" className="py-3 underline underline-offset-4">Bookstore appearances</a>}
        <a href="#media-contact" className="py-3 underline underline-offset-4">Media enquiries</a>
      </nav>

      <Section id="media-kit">
        <SectionHeading eyebrow="Biography" title="Short, Medium, and Long" />
        <div className="max-w-2xl mx-auto space-y-8">
          <div>
            <p className="label-caps text-gold-text mb-2">Short (1–2 sentences)</p>
            <p className="text-text/85 leading-relaxed">{shortBio}</p>
            <MediaTextDownload text={shortBio} filename="gaurav-mishra-short-bio.txt" label="Download short biography" />
          </div>
          <div>
            <p className="label-caps text-gold-text mb-2">Medium (1 paragraph)</p>
            <p className="text-text/85 leading-relaxed">{mediumBio}</p>
            <MediaTextDownload text={mediumBio} filename="gaurav-mishra-medium-bio.txt" label="Download medium biography" />
          </div>
          <div>
            <p className="label-caps text-gold-text mb-2">Long</p>
            <p className="text-text/85 leading-relaxed whitespace-pre-line">{longBio}</p>
            <MediaTextDownload text={longBio} filename="gaurav-mishra-long-bio.txt" label="Download long biography" />
          </div>
        </div>
      </Section>

      <Section id="media-assets" tone="cream">
        <SectionHeading eyebrow="Assets" title="Photography & Book Covers" />
        <div className="max-w-3xl mx-auto grid gap-6 sm:grid-cols-2">
          <div className="rounded-md border border-gold/20 bg-ivory p-6 text-center">
            <img src="/images/author/GM-Photo.jpg" alt="Gaurav Mishra, author portrait" width={128} height={128} loading="lazy" className="mx-auto mb-4 w-32 h-32 rounded-full object-cover object-top border border-gold/25" />
            <p className="font-display text-ink mb-1">Author Portrait</p>
            <p className="label-caps text-2xs text-muted mb-3">Web Resolution</p>
            <a
              href="/images/author/GM-Photo.jpg"
              download="gaurav-mishra-author-photo-web.jpg"
              onClick={() => trackEvent('media_kit_download', { asset: 'author-photo' })}
              className="label-caps text-2xs text-gold-text hover:text-ink transition-colors inline-flex items-center gap-1.5"
            >
              <Download size={16} /> Download Photo
            </a>
            <p className="mt-4 text-sm text-muted">960 × 1440 pixels. For print requirements or image credits, please use the media enquiry form.</p>
          </div>
          <div className="rounded-md border border-gold/20 bg-ivory p-6">
            <p className="font-display text-ink mb-3 text-center">Book Covers</p>
            <ul className="space-y-2.5 text-sm">
              {covers.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3">
                  <span className="text-muted">{b.title} <span className="block text-2xs">{b.language}</span></span>
                  <a href={b.imageSrc} download={`${b.slug}-book-cover.${b.imageSrc?.split('.').pop()}`} aria-label={`Download ${b.title} cover (${b.language})`} onClick={() => trackEvent('media_kit_download', { asset: b.slug })} className="label-caps text-2xs text-gold-text hover:text-ink transition-colors inline-flex min-h-11 items-center gap-1 shrink-0">
                    <Download size={16} /> Download
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {error && <p role="status" className="mx-auto max-w-2xl px-6 py-6 text-muted">Book information is temporarily unavailable. The biographies, portrait and media contact remain available.</p>}

      {(bookstorePhotos.length > 0 || photosError) && (
        <Section id="bookstores" tone="cream">
          <SectionHeading eyebrow="Bookstore Appearances" title="On Shelves Across India" />
          <p className="mx-auto max-w-2xl text-center text-muted leading-relaxed mb-8">
            Photographs of the books in Indian bookstores. Captions identify the locations supplied with each photograph. Stock can change; please check with the store before visiting.
          </p>
          {photosError ? <p role="status" className="text-center text-muted">Bookstore photographs are temporarily unavailable.</p> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookstorePhotos.map(photo => (
                <figure key={photo.id} className="rounded-md border border-gold/20 bg-ivory overflow-hidden">
                  <div className="aspect-[4/3] p-3 flex items-center justify-center">
                    <img src={photo.imageSrc} alt={[photo.bookTitle, photo.caption || 'Bookstore photograph'].filter(Boolean).join(' at ')} className="max-h-full max-w-full object-contain" loading="lazy" />
                  </div>
                  <figcaption className="border-t border-gold/15 p-4 text-center">
                    {photo.bookTitle && <p className="font-display text-lg text-ink">{photo.bookTitle}</p>}
                    {photo.caption && <p className="text-sm text-muted mt-1">{photo.caption}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </Section>
      )}

      {currentRelease && (
        <section className="bg-ink bg-grain text-ivory">
          <div className="hairline-solid w-full opacity-30" />
          <div className="mx-auto max-w-3xl px-6 py-16">
            <p className="eyebrow text-gold-lt mb-6 text-center">Latest Release</p>
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start mb-8">
              <BookCover {...currentRelease} size="sm" href={`/books/${currentRelease.slug}/`} />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-display text-2xl mb-3">{currentRelease.title}</h2>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-4">
                  <FormatBadge tone="dark">{currentRelease.genre}</FormatBadge>
                  <LanguageBadge language={currentRelease.language} tone="dark" />
                  <FormatBadge tone="dark">{getBookAvailabilityLabel(currentRelease)}</FormatBadge>
                </div>
                <p className="text-ivory/75 leading-relaxed">{currentRelease.tagline}</p>
              </div>
            </div>
            <ReleaseDetails book={currentRelease} />
            <div className="mt-6 rounded-md bg-ivory px-5 py-3">
              <MediaTextDownload
                filename={`${currentRelease.slug}-book-information.txt`}
                label="Download book information"
                text={[currentRelease.title, `By ${currentRelease.author}`, `Language: ${currentRelease.language}`, `Genre: ${currentRelease.genre}`, `Release date: ${currentRelease.releaseDate}`, `Status: ${getBookAvailabilityLabel(currentRelease)}`, '', currentRelease.synopsis, '', `https://authorgaurav.com/books/${currentRelease.slug}/`].join('\n')}
              />
            </div>
          </div>
        </section>
      )}

      <Section tone="cream">
        <SectionHeading eyebrow="For Journalists" title="Suggested Interview Topics" />
        <ul className="max-w-2xl mx-auto space-y-3">
          {interviewTopics.map((t) => (
            <li key={t} className="flex gap-3 text-text/85 leading-relaxed">
              <span className="text-gold-text mt-1">—</span> <span>{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="Author Announcements" title="Press Releases" />
        {availableReleases.length > 0 ? (
          <div className="max-w-2xl mx-auto space-y-8">
            {availableReleases.map((release) => (
              <article key={release.slug} className="rounded-md border border-gold/20 bg-ivory p-6">
                <h3 className="font-display text-xl text-ink mb-3">{release.heading}</h3>
                <p className="text-text/85 leading-relaxed">{release.body}</p>
                <MediaTextDownload text={`${release.heading}\n\n${release.body}\n\nBook information: https://authorgaurav.com/books/${release.slug}/\nMedia enquiries: https://authorgaurav.com/contact/?type=media`} filename={`${release.slug}-press-release.txt`} label="Download press release" />
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            heading="No press releases yet"
            message="Press releases will appear here as they're issued."
          />
        )}
      </Section>

      <Section id="media-contact" tone="dark">
        <SectionHeading eyebrow="Get in Touch" title="Media Enquiries" tone="dark" />
        <div className="text-center">
          <PrimaryButton to="/contact/?type=media">Contact for Media or Interview</PrimaryButton>
        </div>
      </Section>
    </>
  );
}
