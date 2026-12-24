import { Link } from 'react-router-dom';
import { useState } from 'react';

interface BookCoverProps {
  id: string;
  title: string;
  titleHtml?: string;
  author: string;
  tagline?: string;
  gradient: string;
  textOnDark?: boolean;
  imageSrc?: string;
  imageWidth?: number;
  imageHeight?: number;
  href?: string;
  external?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'feature' | 'collage' | 'shelf';
  /** Set for the one above-the-fold cover (e.g. the hero) so it isn't lazy-loaded. */
  priority?: boolean;
  /** Fires when the cover is clicked as a navigation link (not shown for a non-href cover). Used for click analytics — never changes navigation itself. */
  onClick?: () => void;
}

// Covers named `<slug>-gaurav-mishra-book-cover.webp` have 160-640px-wide
// siblings (scripts/make-cover-variants.mjs), so the browser can pick the
// smallest one that is sharp at the size actually displayed instead of always
// downloading the full-size file. Anything else (a cover uploaded under
// another name) simply uses its single src, as before.
const COVER_PATTERN = /^(\/images\/book-covers\/.+-gaurav-mishra-book-cover)\.webp$/;

// Display widths per `size` - these mirror the width classes in `sizes` below.
const coverSizesAttr = {
  xs: '(min-width: 1024px) 140px, (min-width: 640px) 120px, 100px',
  sm: '150px',
  md: '(min-width: 1024px) 200px, (min-width: 640px) 160px, 110px',
  lg: '240px',
  feature: '(min-width: 768px) 140px, 100px',
  collage: '(min-width: 768px) 104px, 80px',
  shelf: '(min-width: 768px) 202px, 172px',
};

function coverSrcSet(src: string): string | undefined {
  const match = src.match(COVER_PATTERN);
  return match ? [160, 240, 320, 480, 640].map((w) => `${match[1]}-${w}.webp ${w}w`).join(', ') : undefined;
}

const pixelSizes = {
  xs: { w: 140, h: 210 },
  sm: { w: 150, h: 225 },
  md: { w: 200, h: 300 },
  lg: { w: 240, h: 360 },
  feature: { w: 140, h: 210 },
  collage: { w: 104, h: 156 },
  shelf: { w: 202, h: 284 },
};

export default function BookCover({
  title, titleHtml, author, tagline, gradient, textOnDark = true,
  imageSrc, imageWidth, imageHeight, href, external = false, size = 'md', priority = false, onClick,
}: BookCoverProps) {
  const [imgError, setImgError] = useState(false);

  const sizes = {
    // Deliberately smaller than `md` at every breakpoint — sized for the
    // homepage carousel, where its wrapper (BookCarousel) is narrow enough
    // that `md`'s 200px desktop width overflowed and overlapped neighbors.
    xs: 'w-[100px] h-[150px] sm:w-[120px] sm:h-[180px] lg:w-[140px] lg:h-[210px]',
    sm: 'w-[150px] h-[225px]',
    // Shrinks to fit narrow multi-column grids (e.g. the 2-up mobile bookshelf)
    // before growing to its full size once the grid gives it more room.
    md: 'w-[110px] h-[165px] sm:w-[160px] sm:h-[240px] lg:w-[200px] lg:h-[300px]',
    lg: 'w-[240px] h-[360px]',
    feature: 'w-[100px] h-[150px] md:w-[140px] md:h-[210px]',
    collage: 'w-[80px] h-[120px] md:w-[104px] md:h-[156px]',
    shelf: 'home-shelf-cover',
  };

  const inner = (
    <div className={`book-tilt relative ${sizes[size]} rounded-md shadow-book overflow-hidden border border-black/10 shrink-0 bg-linear-to-br ${gradient}`}>
      {imageSrc && !imgError ? (
        <img
          src={imageSrc}
          srcSet={coverSrcSet(imageSrc)}
          sizes={coverSrcSet(imageSrc) ? coverSizesAttr[size] : undefined}
          alt={`${title} by ${author} book cover`}
          width={imageWidth ?? pixelSizes[size].w}
          height={imageHeight ?? pixelSizes[size].h}
          className="w-full h-full object-contain object-center"
          onError={() => setImgError(true)}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding={priority ? 'sync' : 'async'}
        />
      ) : (
        <div className={`w-full h-full bg-linear-to-br ${gradient} flex flex-col items-center justify-between p-4 text-center`}>
          <div className={`pointer-events-none absolute inset-2 rounded-xs border ${textOnDark ? 'border-gold-lt/40' : 'border-ink/15'}`} />
          <div className="mt-4 w-12 hairline-solid" />
          <div className="flex-1 flex flex-col items-center justify-center gap-2 px-2">
            <h3
              className={`font-display font-medium leading-tight text-base ${textOnDark ? 'text-ivory' : 'text-ink'}`}
              dangerouslySetInnerHTML={{ __html: titleHtml || title }}
            />
            {tagline && (
              <p className={`font-body italic text-[0.7rem] leading-snug ${textOnDark ? 'text-gold-lt/90' : 'text-ink/70'} line-clamp-2`}>
                {tagline}
              </p>
            )}
          </div>
          <div className="mb-3 w-10 hairline-solid" />
          <p className={`label-caps mb-2 ${textOnDark ? 'text-gold-lt/85' : 'text-ink/65'}`}>{author}</p>
        </div>
      )}
    </div>
  );

  if (!href) return inner;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}: book website`} className="inline-block" onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={href} aria-label={`${title}: view details`} className="inline-block" onClick={onClick}>
      {inner}
    </Link>
  );
}
