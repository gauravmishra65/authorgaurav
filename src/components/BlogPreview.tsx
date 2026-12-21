import { Link } from 'react-router-dom';
import { fetchBlogPosts } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import Divider from './Divider';

export default function BlogPreview() {
  const { data: posts } = useSupabaseData(fetchBlogPosts, []);
  const latest = (posts ?? []).slice(0, 3);
  if (latest.length === 0) return null;
  return (
    <section aria-labelledby="journal-heading" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="text-center">
        <p className="eyebrow text-gold-text mb-3">Journal</p>
        <h2 id="journal-heading" className="font-display text-3xl md:text-4xl text-ink">From the Journal</h2>
        <p className="text-muted mt-4">Notes on books, writing, stories, faith and the ideas behind the work.</p>
        <Divider className="my-8!" />
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {latest.map((p) => (
          <Link key={p.id} to={`/blog/${p.slug}/`} className="group flex flex-col rounded-md border border-gold/15 bg-cream overflow-hidden shadow-luxury transition-all hover:-translate-y-1 hover:shadow-book-hover">
            <div className={`h-40 bg-linear-to-br ${p.gradient} relative`}>
              <span className="absolute bottom-3 left-3 label-caps text-2xs text-ivory/85 bg-ink/70 px-2 py-1 rounded-xs">{p.category}</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-2xs text-muted mb-2">{p.date} · {p.readTime} read</p>
              <h3 className="font-display text-lg text-ink mb-2 group-hover:text-gold-text transition-colors">{p.title}</h3>
              <p className="text-sm text-muted leading-relaxed line-clamp-3">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/blog/" className="btn-caps btn-gold-outline inline-block rounded-xs px-6 py-3">Read the Journal</Link>
      </div>
    </section>
  );
}
