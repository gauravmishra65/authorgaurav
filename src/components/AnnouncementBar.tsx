import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getBookAnnouncement } from '../data/announcement';
import { fetchBooks } from '../lib/queries';
import { useSupabaseData } from '../lib/useSupabaseData';

export default function AnnouncementBar() {
  const { data: books } = useSupabaseData(fetchBooks, []);
  const activeAnnouncement = getBookAnnouncement(books ?? []);
  if (!activeAnnouncement) return null;

  return (
    <div role="region" aria-label="Site announcement" className="site-announcement">
      <span>{activeAnnouncement.message}</span><span aria-hidden="true">·</span>
      <Link to={activeAnnouncement.ctaHref}>{activeAnnouncement.ctaLabel} <ArrowRight size={15} aria-hidden="true" /></Link>
    </div>
  );
}
