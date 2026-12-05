import { useState } from 'react';

// Branded illustration shown when a property has no photo or the photo fails to load.
function Skyline() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pi-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#18244F" />
          <stop offset="1" stopColor="#0A1128" />
        </linearGradient>
        <linearGradient id="pi-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3A1" />
          <stop offset="1" stopColor="#8E6B1F" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pi-bg)" />
      <g fill="url(#pi-gold)" opacity="0.9">
        <rect x="246" y="70" width="34" height="170" rx="2" />
        <rect x="288" y="110" width="28" height="130" rx="2" />
        <rect x="206" y="130" width="30" height="110" rx="2" />
        <path d="M90 240V170L150 118L210 170V240Z" />
      </g>
      <rect x="138" y="190" width="24" height="50" fill="#0A1128" />
      <rect x="132" y="150" width="14" height="14" fill="#0A1128" />
      <rect x="154" y="150" width="14" height="14" fill="#0A1128" />
      <rect y="240" width="400" height="60" fill="#070C1C" />
    </svg>
  );
}

export default function PropertyImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className={`overflow-hidden bg-navy-900 ${className}`}>
        <Skyline />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width="900"
      height="675"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
