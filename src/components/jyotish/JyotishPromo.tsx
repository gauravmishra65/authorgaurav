import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { APP, homePromo } from '../../data/gauravJyotish';
import { trackEvent } from '../../lib/analytics';

/** Homepage section for the Gaurav Jyotish app: what it is, the Google Play
 * link and a link to the full app page. Uses the app's own palette (the
 * `jyotish` scope in index.css) so it reads as a different product from the
 * books around it. */
export default function JyotishPromo() {
  return (
    <section className="jyotish jy-hero" aria-labelledby="jyotish-promo-heading">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-14 md:grid-cols-[auto_1fr] md:py-16">
        <img
          src={APP.icon}
          alt=""
          width={160}
          height={160}
          loading="lazy"
          decoding="async"
          className="mx-auto h-32 w-32 rounded-[1.8rem] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.7)] md:h-40 md:w-40"
        />
        <div>
          <p className="eyebrow jy-eyebrow-dark mb-3">{homePromo.eyebrow}</p>
          <h2 id="jyotish-promo-heading" className="font-display text-3xl leading-tight md:text-4xl">
            {homePromo.headline}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#f7f3ec]/85">{homePromo.body}</p>
          <ul className="mt-5 space-y-2">
            {homePromo.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[#f7f3ec]/90">
                <Check size={18} className="mt-1 flex-none text-[#f6b347]" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-4">
            {APP.playStoreUrl && (
              <a
                href={APP.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('jyotish_play_click', { source: 'homepage' })}
                className="btn-caps jy-btn jy-btn-gold"
              >
                {homePromo.play}
              </a>
            )}
            <Link
              to={`${APP.path}/`}
              onClick={() => trackEvent('homepage_cta_click', { label: homePromo.more })}
              className="btn-caps jy-btn jy-btn-ghost"
            >
              {homePromo.more}
            </Link>
          </div>
          <p className="mt-4 text-sm text-[#f7f3ec]/80">{homePromo.trialNote}</p>
        </div>
      </div>
    </section>
  );
}
