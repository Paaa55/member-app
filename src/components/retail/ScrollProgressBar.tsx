'use client';

import { useEffect, useState } from 'react';

/**
 * Thin luminous emerald-to-gold reading progress indicator pinned under RetailHeader.
 * Uses native CSS `animation-timeline: scroll()` when available and falls back
 * gracefully to passive scroll listener + compositor `scaleX`.
 */
export default function ScrollProgressBar() {
  const [useFallback, setUseFallback] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');
    if (supportsScrollTimeline) return;

    queueMicrotask(() => setUseFallback(true));

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setProgress(ratio);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-transparent overflow-hidden"
    >
      <div
        className={`h-full w-full bg-gradient-to-r from-[#04A148] via-[#10B981] to-[#F59E0B] ${
          useFallback ? 'origin-left transition-transform duration-100 ease-out' : 'tj-scroll-progress-native'
        }`}
        style={useFallback ? { transform: `scaleX(${progress})` } : undefined}
      />
    </div>
  );
}
