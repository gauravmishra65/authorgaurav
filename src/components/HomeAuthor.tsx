import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AUTHOR_PORTRAIT_PATH, AUTHOR_SHORT_BIO } from '../data/author';
export default function HomeAuthor() {
  return <section className="home-author" aria-labelledby="home-author-heading">
    <div className="editorial-container home-author-grid">
      <figure><img src={AUTHOR_PORTRAIT_PATH} alt="Portrait of author Gaurav Mishra" width={960} height={1440} loading="lazy" decoding="async" /><figcaption>Gaurav Mishra · The person behind the pages</figcaption></figure>
      <div className="home-author-copy"><p className="editorial-kicker">02 / Meet the author</p><h2 id="home-author-heading">Curiosity doesn’t<br />stay in one lane.</h2><p>{AUTHOR_SHORT_BIO}</p><p>From the love story of <em>Offbeat Love</em> to the suspense of <em>Shadow Code</em>, the journey continues through travel, faith and the questions of everyday life.</p><Link to="/about/" className="editorial-link">Read my story <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </div>
  </section>;
}
