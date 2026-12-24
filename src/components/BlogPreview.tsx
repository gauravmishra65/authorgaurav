import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fetchBlogPosts } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';
import { excerpt } from '../lib/excerpt';
export default function BlogPreview() {
  const { data: posts } = useSupabaseData(fetchBlogPosts, []);
  const latest = (posts ?? []).slice(0, 3);
  if (!latest.length) return null;
  return <section aria-labelledby="journal-heading" className="home-journal"><div className="editorial-container">
    <div className="home-section-heading"><div><p className="editorial-kicker">03 / From the journal</p><h2 id="journal-heading">Between the books.</h2></div><Link to="/blog/" className="editorial-link">All journal entries <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    <div className="home-journal-grid">{latest.map(post => <article key={post.id}><p className="home-journal-category">{post.category}</p><p className="home-journal-date"><time dateTime={post.publishedAt}>{post.date}</time> · {post.readTime} read</p><h3><Link to={`/blog/${post.slug}/`}>{post.title}</Link></h3><p className="home-journal-excerpt">{excerpt(post.excerpt, 155)}</p><Link to={`/blog/${post.slug}/`} className="editorial-link" aria-label={`Read the story: ${post.title}`}>Read the story <ArrowUpRight size={17} aria-hidden="true" /></Link></article>)}</div>
  </div></section>;
}
