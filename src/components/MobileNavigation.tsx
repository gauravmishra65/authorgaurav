import { useEffect, useRef, type RefObject } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import SocialLinks from './SocialLinks';
import { samePath } from '../lib/url';

interface NavLink {
  label: string;
  to: string;
}

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  /** Always-visible-on-desktop links (Home, Books, and the primary tier) — rendered first, no heading. */
  primaryLinks: NavLink[];
  /** Links tucked into the desktop "More" dropdown — rendered after primaryLinks under a small heading, since mobile has no dropdown to hide them in. */
  secondaryLinks: NavLink[];
  toggleButtonRef: RefObject<HTMLButtonElement | null>;
  /** Reader Circle destination shared with the desktop navigation. */
  exploreCtaLabel: string;
  exploreCtaHref: string;
}

/** Accessible mobile drawer: role="dialog", focus enters on open and is
 * trapped within the panel, Escape closes and returns focus to the toggle
 * button, background scroll is locked while open, and the panel is fully
 * out of the tab order (visibility:hidden, not just clipped) while closed. */
export default function MobileNavigation({ open, onClose, primaryLinks, secondaryLinks, toggleButtonRef, exploreCtaLabel, exploreCtaHref }: MobileNavigationProps) {
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;

    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>('a, button'));
    focusables()[0]?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        toggleButtonRef.current?.focus();
        return;
      }
      if (e.key === 'Tab') {
        const list = focusables();
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    panel.addEventListener('keydown', onKeyDown);
    return () => {
      panel.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose, toggleButtonRef]);

  const closeAndReturnFocus = () => {
    onClose();
    toggleButtonRef.current?.focus();
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={open ? true : undefined}
      aria-hidden={!open}
      aria-label="Site navigation"
      id="site-mobile-navigation"
      className="site-mobile-navigation"
      hidden={!open}
    >
      <ul className="site-mobile-links editorial-container">
        <li className="flex justify-end pb-1">
          <button onClick={closeAndReturnFocus} className="site-mobile-close" aria-label="Close menu">
            <X size={18} /> Close
          </button>
        </li>
        {primaryLinks.map((l) => (
          <li key={l.to}>
            <Link to={l.to} onClick={onClose} className="site-mobile-link" aria-current={samePath(location.pathname, l.to) ? 'page' : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
        <li className="pt-3">
          <p className="editorial-kicker">More</p>
        </li>
        {secondaryLinks.map((l) => (
          <li key={l.to}>
            <Link to={l.to} onClick={onClose} className="site-mobile-link" aria-current={samePath(location.pathname, l.to) ? 'page' : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
        <li className="pt-3">
          <Link to={exploreCtaHref} onClick={onClose} className="editorial-button">{exploreCtaLabel}</Link>
        </li>
        <li className="pt-4">
          <SocialLinks size={19} iconClassName="text-ink hover:text-gold-text transition-colors" />
        </li>
      </ul>
    </div>
  );
}
