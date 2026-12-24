import { Link } from 'react-router-dom';
import SocialLinks from './SocialLinks';
import { trackEvent } from '../lib/analytics';
const groups = [
  { title: 'Explore', links: [['All books','/books/'],['Start here','/start-here/'],['Where to buy','/where-to-buy/'],['About Gaurav','/about/'],['Journal','/blog/'],['Media & press','/media/']] },
  { title: 'For readers', links: [['Join the Reader Circle','/reader-circle/'],['Reader resources','/readers/'],['Book clubs','/book-clubs/'],['Reader reviews','/testimonials/'],['Writing resources','/writing-resources/'],['Interview resources','/interview-resources/']] },
  { title: 'Stay connected', links: [['Contact','/contact/'],['News','/news/'],['Events','/events/'],['WriteTogetherHub','/write-together-hub/'],['Gaurav Jyotish','/gaurav-jyotish/']] },
];
const worlds = ['https://off-beat-love.com','https://the-shadow-code.com','https://zero-account.com/','https://writetogetherhub.com'];
export default function HomeFooter() {
  return <footer className="home-footer"><div className="editorial-container">
    <div className="home-footer-grid"><div className="home-footer-brand"><Link to="/" className="site-wordmark"><span>Gaurav Mishra.</span><small>Author · Storyteller</small></Link><p>Stories of love, faith, ambition and the hidden systems that shape our lives.</p><SocialLinks size={20} /></div>
      {groups.map(group => <nav key={group.title} aria-label={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul></nav>)}
    </div>
    <div className="home-footer-worlds"><p>More worlds</p><div>{worlds.map(href => <a key={href} href={href} target="_blank" rel="noopener noreferrer" onClick={() => { if (href.includes('writetogetherhub')) trackEvent('writetogetherhub_click', { source: 'footer' }); }}>{new URL(href).hostname} <span aria-hidden="true">↗</span></a>)}</div></div>
    <div className="home-footer-bottom"><p>© {new Date().getFullYear()} Gaurav Mishra</p><nav aria-label="Website information"><Link to="/privacy-policy/">Privacy</Link><Link to="/terms/">Terms</Link><Link to="/accessibility/">Accessibility</Link></nav></div>
  </div></footer>;
}
