import { useLayoutEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { hashString, initials } from '../../utils/format';
const GRADIENTS = [['#6366f1', '#a855f7'], ['#10b981', '#06b6d4'], ['#f59e0b', '#ef4444'], ['#3b82f6', '#22d3ee'], ['#ec4899', '#8b5cf6'], ['#14b8a6', '#6366f1']];
const SRCSET_WIDTHS = [160, 320, 480, 640, 960];
const buildSources = src => {
  try {
    const url = new URL(src);
    if (url.hostname !== 'images.unsplash.com') return {
      src
    };
    const at = w => {
      const u = new URL(url);
      u.searchParams.set('w', String(w));
      u.searchParams.set('auto', 'format');
      u.searchParams.set('fit', 'crop');
      u.searchParams.set('q', '70');
      return u.toString();
    };
    return {
      src: at(640),
      srcSet: SRCSET_WIDTHS.map(w => `${at(w)} ${w}w`).join(', ')
    };
  } catch {
    return {
      src
    };
  }
};
function Fallback({
  alt,
  className
}) {
  const [from, to] = GRADIENTS[hashString(alt) % GRADIENTS.length];
  const id = `g${hashString(alt)}`;
  return <div className={`relative overflow-hidden ${className}`} role="img" aria-label={alt}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 250">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill={`url(#${id})`} />
        <circle cx="330" cy="40" r="90" fill="white" opacity="0.08" />
        <circle cx="60" cy="230" r="110" fill="black" opacity="0.12" />
        <path d="M0 180 Q 100 130 200 175 T 400 160 V250 H0Z" fill="white" opacity="0.07" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-white/90">
        <span className="font-display text-3xl font-bold drop-shadow">{initials(alt) || <ImageOff />}</span>
      </div>
    </div>;
}
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  sizes = '100vw',
  priority = false
}) {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [failedSrc, setFailedSrc] = useState(null);
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) setLoadedSrc(src);else if (src) setFailedSrc(src);
    }
  }, [src]);
  if (!src || failedSrc === src) return <Fallback alt={alt} className={className} />;
  const loaded = loadedSrc === src;
  const sources = buildSources(src);
  return <div className={`relative overflow-hidden ${className}`}>
      {!loaded && <div className="skeleton absolute inset-0 rounded-none" />}
      <img ref={imgRef} {...sources} sizes={sources.srcSet ? sizes : undefined} alt={alt} loading={priority ? 'eager' : 'lazy'} {...{
      fetchpriority: priority ? 'high' : 'auto'
    }} decoding="async" onLoad={() => setLoadedSrc(src)} onError={() => setFailedSrc(src)} className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`} />
    </div>;
}
