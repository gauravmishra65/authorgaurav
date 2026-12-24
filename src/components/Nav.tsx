import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import MobileNavigation from './MobileNavigation';
import { readerGroups, readerGroupHref } from '../lib/readerDiscovery';
import { samePath } from '../lib/url';

const primaryLinks = [
  { label: 'Start here', to: '/start-here/' },
  { label: 'Journal', to: '/blog/' },
  { label: 'About', to: '/about/' },
  { label: 'Gaurav Jyothish', to: '/gaurav-jyotish/' },
];
const secondaryLinks = [
  { label: 'Readers', to: '/readers/' },
  { label: 'Media', to: '/media/' },
  { label: 'Where to buy', to: '/where-to-buy/' },
  { label: 'News', to: '/news/' },
  { label: 'Events', to: '/events/' },
  { label: 'Contact', to: '/contact/' },
];
const booksMenuLinks = [
  { label: 'All books', to: '/books/' },
  ...readerGroups.filter(group => group !== 'All').map(group => ({ label: group === 'Upcoming' ? 'Upcoming books' : group, to: readerGroupHref(group) })),
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'books' | 'more' | null>(null);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const booksRef = useRef<HTMLLIElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const [lastLocation, setLastLocation] = useState(location.key);
  if (location.key !== lastLocation) {
    setLastLocation(location.key);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)');
    const onResize = () => { if (desktop.matches) setMobileOpen(false); else setOpenDropdown(null); };
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;
    const container = openDropdown === 'books' ? booksRef.current : moreRef.current;
    function onPointerDown(event: PointerEvent) {
      if (!container?.contains(event.target as Node)) setOpenDropdown(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (container?.contains(document.activeElement)) container.querySelector('button')?.focus();
        setOpenDropdown(null);
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openDropdown]);

  return <header className="site-header">
    <nav className="site-nav editorial-container" aria-label="Main navigation">
      <Link to="/" className="site-wordmark" aria-label="Gaurav Mishra, home">
        <img className="site-brand-mark" src="/images/brand/cat-mark.png" alt="" width="231" height="424" />
        <span className="site-wordmark-copy"><span className="site-wordmark-name">Gaurav Mishra<span className="site-wordmark-dot">.</span></span><small>Author · Storyteller</small></span>
      </Link>
      <ul className="site-nav-links">
        <li className="site-nav-disclosure" ref={booksRef} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenDropdown(null); }}>
          <button type="button" className="site-nav-item" aria-expanded={openDropdown === 'books'} aria-controls="site-books-links" aria-current={location.pathname.startsWith('/books') ? 'page' : undefined} onClick={() => setOpenDropdown(value => value === 'books' ? null : 'books')}>Books <ChevronDown size={14} aria-hidden="true" /></button>
          <ul id="site-books-links" className="site-nav-dropdown" hidden={openDropdown !== 'books'}>{booksMenuLinks.map(link => <li key={link.to}><Link to={link.to} onClick={() => setOpenDropdown(null)}>{link.label}</Link></li>)}</ul>
        </li>
        {primaryLinks.map(link => <li key={link.to}><Link className="site-nav-item" to={link.to} aria-current={samePath(location.pathname, link.to) ? 'page' : undefined}>{link.label}</Link></li>)}
        <li className="site-nav-disclosure" ref={moreRef} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenDropdown(null); }}>
          <button type="button" className="site-nav-item" aria-expanded={openDropdown === 'more'} aria-controls="site-more-links" aria-current={secondaryLinks.some(link => samePath(location.pathname, link.to)) ? 'page' : undefined} onClick={() => setOpenDropdown(value => value === 'more' ? null : 'more')}>More <ChevronDown size={14} aria-hidden="true" /></button>
          <ul id="site-more-links" className="site-nav-dropdown is-right" hidden={openDropdown !== 'more'}>{secondaryLinks.map(link => <li key={link.to}><Link to={link.to} onClick={() => setOpenDropdown(null)}>{link.label}</Link></li>)}</ul>
        </li>
        <li><Link to="/reader-circle/" className="site-nav-circle" aria-current={samePath(location.pathname, '/reader-circle/') ? 'page' : undefined}>Reader Circle <ArrowUpRight size={15} aria-hidden="true" /></Link></li>
      </ul>
      <button ref={toggleRef} type="button" className="site-menu-toggle" onClick={() => setMobileOpen(value => !value)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="site-mobile-navigation">{mobileOpen ? <>Close <X size={19} aria-hidden="true" /></> : <>Menu <Menu size={19} aria-hidden="true" /></>}</button>
    </nav>
    <MobileNavigation open={mobileOpen} onClose={closeMobile} primaryLinks={[{ label: 'Home', to: '/' }, { label: 'Books', to: '/books/' }, ...primaryLinks]} secondaryLinks={secondaryLinks} toggleButtonRef={toggleRef} exploreCtaLabel="Join the Reader Circle" exploreCtaHref="/reader-circle/" />
  </header>;
}
