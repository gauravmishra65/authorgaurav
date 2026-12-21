import { Link } from 'react-router-dom';
import { fetchNewsItems } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import Divider from './Divider';
import { excerpt } from '../lib/excerpt';

export default function NewsPreview() {
  const { data: news } = useSupabaseData(fetchNewsItems, []);
  const latest = (news ?? []).slice(0, 3);
  if (latest.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-6 pt-20 pb-10">
      <div className="text-center">
        <p className="eyebrow text-gold-text mb-3">News &amp; Events</p>
        <h2 className="font-display text-3xl md:text-4xl text-ink">What's happening</h2>
        <Divider className="my-8!" />
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {latest.map((n) => (
          <Link key={n.id} to={`/news/#news-${n.slug}`} className="group flex flex-col rounded-md border border-gold/15 bg-cream overflow-hidden shadow-luxury transition-all hover:-translate-y-1 hover:shadow-book-hover">
            <div className={`h-40 bg-linear-to-br ${n.gradient} relative`}>
              <span className="absolute bottom-3 left-3 label-caps text-2xs text-ivory/85 bg-ink/70 px-2 py-1 rounded-xs">{n.category}</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-2xs text-muted mb-2">{n.date}</p>
              <h3 className="font-display text-lg text-ink mb-2 group-hover:text-gold-text transition-colors">{n.title}</h3>
              <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-5">{excerpt(n.excerpt, 180)}</p>
              <span className="label-caps text-2xs text-gold-text mt-auto inline-flex items-center gap-2">Read more <span aria-hidden="true">→</span><span className="sr-only"> about {n.title}</span></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/news/" className="btn-caps btn-gold-outline inline-block rounded-xs px-6 py-3">See All News</Link>
      </div>
    </section>
  );
}
