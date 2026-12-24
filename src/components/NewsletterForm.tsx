import { useState, type FormEvent } from 'react';
import { Mail, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NEWSLETTER_ENDPOINT, SUPABASE_ANON_KEY } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';
import { getReaderMagnet } from '../data/readerMagnets';

interface NewsletterFormProps {
  /** Unique id so multiple forms on one page (footer + banner) don't collide. */
  id: string;
  layout?: 'banner' | 'compact' | 'editorial';
  buttonLabel?: string;
  className?: string;
  /** Where this form appears, stored alongside the subscriber for reference. */
  source?: string;
  /** Adds a genre-preference select — used on the Start Here page and the homepage Reader Circle so readers can flag what they're into. */
  showGenrePreference?: boolean;
  /** Called right after a real (non-duplicate, non-error) signup, with the
   * genre preference the reader chose (or '' if none/not shown). Every
   * existing embed (footer, book pages, etc.) leaves this unset and keeps
   * its own inline "you're on the list" card — only /reader-circle uses it,
   * to navigate to the dedicated /reader-circle/welcome confirmation page. */
  onSuccess?: (genrePreference: string) => void;
}

type Status = 'idle' | 'loading' | 'success' | 'duplicate' | 'error';

const genrePreferenceOptions = ['Thrillers', 'Romance', 'Spiritual books', 'Writing resources', 'All updates'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm({ id, layout = 'banner', buttonLabel = 'Subscribe', className = '', source = 'website', showGenrePreference = false, onSuccess }: NewsletterFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [genrePreference, setGenrePreference] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'loading' || !consent) return;
    const normalizedEmail = email.trim();
    if (!EMAIL_RE.test(normalizedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');

    setStatus('loading');
    setErrorMessage('');
    try {
      const res = await fetch(NEWSLETTER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
        body: JSON.stringify({
          name: name || undefined,
          email: normalizedEmail,
          source,
          interest: genrePreference || undefined,
          consent,
          company: honeypot,
        }),
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMessage(
          body?.error === 'rate_limited'
            ? "You already signed up moments ago. Please wait a minute and try again."
            : body?.error === 'invalid_email'
              ? 'Please enter a valid email address.'
              : 'Something went wrong. Please try again.',
        );
        setStatus('error');
        return;
      }

      if (body?.status === 'duplicate') {
        setStatus('duplicate');
        return;
      }

      // A successful HTTP response alone does not confirm a saved subscription.
      if (body?.status !== 'subscribed' && body?.status !== 'success') {
        setErrorMessage('We could not confirm your signup. Please try again.');
        setStatus('error');
        return;
      }

      trackEvent('newsletter_signup', { source, interest: genrePreference || undefined });
      setStatus('success');
      onSuccess?.(genrePreference);
    } catch {
      setErrorMessage('Something went wrong. Please check your connection and try again.');
      setStatus('error');
    }
  };

  if (status === 'duplicate') {
    return layout === 'compact' ? (
      <p role="status" className={`text-sm text-gold-lt ${className}`}>You're already on the list. Thank you!</p>
    ) : (
      <div role="status" className={`mx-auto max-w-md rounded-md border border-gold/40 bg-cream/80 px-6 py-6 text-ink ${className}`}>
        <p className="font-display text-lg">You're already on the list</p>
        <p className="text-sm text-muted mt-1">This email address is already registered with the Reader Circle.</p>
      </div>
    );
  }

  if (status === 'success') {
    const magnet = getReaderMagnet(genrePreference);
    return layout === 'compact' ? (
      <p role="status" className={`text-sm text-gold-lt ${className}`}>Thank you. Your signup has been saved.</p>
    ) : (
      <div role="status" className={`mx-auto max-w-md rounded-md border border-gold/40 bg-cream/80 px-6 py-6 text-ink ${className}`}>
        <p className="font-display text-lg">You're on the list.</p>
        <p className="text-sm text-muted mt-1">Your signup has been saved. Thank you for joining the Reader Circle.</p>
        {magnet?.fileUrl && (
          <a
            href={magnet.fileUrl}
            download
            className="mt-4 inline-flex items-center gap-1.5 label-caps text-2xs text-gold-text hover:text-ink transition-colors"
          >
            <Download size={16} /> Download your {magnet.label}
          </a>
        )}
      </div>
    );
  }

  const genreSelect = showGenrePreference && (
    <div className={layout === 'editorial' ? 'home-newsletter-field' : undefined}>
      <label htmlFor={`${id}-genre`} className={layout === 'editorial' ? undefined : 'sr-only'}>What do you love reading?</label>
      <select
        id={`${id}-genre`}
        value={genrePreference}
        onChange={(e) => setGenrePreference(e.target.value)}
        className={layout === 'compact'
          ? 'bg-transparent text-ivory text-sm w-full focus:outline-hidden border-b border-gold/40 pb-2'
          : 'w-full rounded-xs border border-gold/40 bg-cream/90 px-4 py-3 text-ink focus:border-gold focus:outline-hidden sm:w-auto'}
      >
        <option value="">What do you love reading? (optional)</option>
        {genrePreferenceOptions.map((g) => <option key={g} value={g}>{g}</option>)}
      </select>
    </div>
  );

  // Honeypot: invisible to sighted and screen-reader users alike, but a bot
  // that fills every field it finds will trip it. Named "company" to match
  // the same trap already used on the Contact form.
  const honeypotField = (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
      <label htmlFor={`${id}-company`}>Company</label>
      <input
        id={`${id}-company`}
        name="company"
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );

  const consentCheckbox = (
    <label className={`flex items-start gap-2 cursor-pointer text-left text-sm ${layout === 'compact' ? 'text-ivory/70' : 'text-muted'}`}>
      <input
        type="checkbox"
        required
        checked={consent}
        onChange={(e) => setConsent(e.target.checked)}
        className="mt-0.5 h-3.5 w-3.5 accent-gold shrink-0"
      />
      <span>
        I'd like to receive email updates from Gaurav Mishra. See the{' '}
        <Link to="/privacy-policy/" className="underline hover:no-underline">Privacy Policy</Link>.
      </span>
    </label>
  );

  if (layout === 'editorial') {
    return <form onSubmit={handleSubmit} noValidate className={`home-newsletter-form ${className}`}>
      <div className="home-newsletter-options"><div className="home-newsletter-field"><label htmlFor={`${id}-name`}>Name <span>(optional)</span></label><input id={`${id}-name`} type="text" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></div>{genreSelect}</div>
      <div className="home-newsletter-field"><label htmlFor={id}>Email address</label><div className="home-newsletter-email"><input id={id} type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" aria-invalid={!!emailError} aria-describedby={emailError ? `${id}-email-error` : undefined} /><button type="submit" className="editorial-button" disabled={status === 'loading' || !consent}>{status === 'loading' ? 'Sending…' : buttonLabel}</button></div></div>
      {honeypotField}
      {emailError && <p id={`${id}-email-error`} role="alert">{emailError}</p>}
      <div className="home-newsletter-consent">{consentCheckbox}</div>
      {status === 'error' && <p role="alert">{errorMessage}</p>}
    </form>;
  }

  if (layout === 'compact') {
    return (
      <form onSubmit={handleSubmit} noValidate className={`flex flex-col gap-2.5 ${className}`}>
        <label htmlFor={`${id}-name`} className="sr-only">Name</label>
        <input
          id={`${id}-name`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="bg-transparent text-ivory placeholder:text-ivory/40 text-sm w-full border-b border-gold/40 pb-2 focus:outline-hidden"
        />
        <label htmlFor={id} className="sr-only">Email address</label>
        <div className="flex items-center gap-2 border-b border-gold/40 pb-2">
          <Mail size={16} className="text-gold-text/70" />
          <input
            id={id}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            aria-invalid={!!emailError}
            aria-describedby={emailError ? `${id}-email-error` : undefined}
            className="bg-transparent text-ivory placeholder:text-ivory/40 text-sm w-full focus:outline-hidden"
          />
        </div>
        {emailError && <p id={`${id}-email-error`} role="alert" className="text-sm text-rose">{emailError}</p>}
        {genreSelect}
        {honeypotField}
        {consentCheckbox}
        {status === 'error' && <p role="alert" className="text-sm text-rose">{errorMessage}</p>}
        <button type="submit" disabled={status === 'loading' || !consent} className={`btn-caps btn-gold-outline px-4 py-2 rounded-xs disabled:opacity-60 ${layout === 'compact' ? 'w-full text-center' : 'self-start'}`}>
          {status === 'loading' ? 'Sending…' : buttonLabel}
        </button>
      </form>
    );
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row sm:flex-wrap">
        <label htmlFor={`${id}-name`} className="sr-only">Name</label>
        <input
          id={`${id}-name`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="flex-1 rounded-xs border border-gold/40 bg-cream/90 px-4 py-3 text-ink placeholder:text-muted/60 focus:border-gold focus:outline-hidden"
        />
        <label htmlFor={id} className="sr-only">Email address</label>
        <input
          id={id}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-invalid={!!emailError}
          aria-describedby={emailError ? `${id}-email-error` : undefined}
          className="flex-1 rounded-xs border border-gold/40 bg-cream/90 px-4 py-3 text-ink placeholder:text-muted/60 focus:border-gold focus:outline-hidden"
        />
        {genreSelect}
        {honeypotField}
        <button type="submit" disabled={status === 'loading' || !consent} className="btn-caps btn-gold rounded-xs px-6 py-3 whitespace-nowrap disabled:opacity-60">
          {status === 'loading' ? 'Sending…' : buttonLabel}
        </button>
      </form>
      {emailError && <p id={`${id}-email-error`} role="alert" className="text-sm text-rose mt-2 text-center">{emailError}</p>}
      <div className="mt-3 max-w-md mx-auto">{consentCheckbox}</div>
      {status === 'error' && <p role="alert" className="text-sm text-rose mt-3 text-center">{errorMessage}</p>}
    </div>
  );
}
