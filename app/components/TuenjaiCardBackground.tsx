'use client';

import { useId } from 'react';

/**
 * Shared lush Tuenjai card background derived from public/images/promos/promo-1.svg.
 * Uses React useId() so multiple cards mounted on the same screen have unique SVG gradient IDs.
 */
export default function TuenjaiCardBackground() {
  const uid = useId().replace(/:/g, '');
  const bgId = `tj-bg-${uid}`;
  const glowId = `tj-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 640 340"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#04A148" />
          <stop offset="55%" stopColor="#03873C" />
          <stop offset="100%" stopColor="#025E2A" />
        </linearGradient>
        <radialGradient id={glowId} cx="82%" cy="28%" r="48%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="340" fill={`url(#${bgId})`} />
      <rect width="640" height="340" fill={`url(#${glowId})`} />
      <circle cx="560" cy="70" r="110" fill="#ffffff" fillOpacity="0.08" />
      <circle cx="545" cy="270" r="85" fill="#E61E2A" fillOpacity="0.22" />
      <circle cx="48" cy="295" r="70" fill="#013D1A" fillOpacity="0.3" />
    </svg>
  );
}
