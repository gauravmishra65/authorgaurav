import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

const paths = [
  { label: 'Suspense & Mystery', category: 'Thriller', description: 'Hidden truths. Decisions that change everything.' },
  { label: 'Love & Relationships', category: 'Romance', description: 'Different worlds. The people who bring us home.' },
  { label: 'Faith & Reflection', category: 'Spiritual', description: 'Ancient wisdom. A place in our everyday lives.' },
  { label: 'Life & Personal Growth', category: 'Personal Growth', description: 'The choices we make. The people we become.' },
];
export default function HomeReadingPaths() {
  return <section className="home-reading-paths" aria-labelledby="reading-paths-heading">
    <div className="editorial-container">
      <div className="home-section-heading"><div><p className="editorial-kicker">A place to begin</p><h2 id="reading-paths-heading">What draws you in?</h2></div><Link to="/start-here/" className="editorial-link">Find your next read <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      <div className="home-path-grid">{paths.map((path, index) => <Link key={path.category} to={`/books/?category=${encodeURIComponent(path.category)}`} className="home-reading-path" aria-label={path.label} onClick={() => trackEvent('homepage_cta_click', { label: path.label, source: 'reading-mood' })}>
        <span className="home-path-number" aria-hidden="true">0{index + 1}</span><h3>{path.label}</h3><p>{path.description}</p><ArrowUpRight size={22} aria-hidden="true" />
      </Link>)}</div>
    </div>
  </section>;
}
