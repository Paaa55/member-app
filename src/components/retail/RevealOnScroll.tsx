'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  delayMs?: number;
}

/**
 * GPU-composited scroll-triggered entrance reveal.
 * Defaults to visible during SSR and under `prefers-reduced-motion: reduce`,
 * then smoothly animates below-the-fold sections into view once via IntersectionObserver.
 */
export default function RevealOnScroll({
  children,
  className = '',
  direction = 'up',
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      queueMicrotask(() => setState('visible'));
      return;
    }

    // If element is already inside or above the viewport on mount, show immediately without hiding
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      queueMicrotask(() => setState('visible'));
      return;
    }

    queueMicrotask(() => setState('hidden'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.08,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-6'
      : direction === 'right'
        ? 'translate-x-6'
        : direction === 'scale'
          ? 'scale-[0.96] translate-y-4'
          : 'translate-y-7';

  const motionClass =
    state === 'hidden'
      ? `opacity-0 ${hiddenTransform}`
      : 'opacity-100 translate-x-0 translate-y-0 scale-100';

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform ${motionClass} ${className}`}
    >
      {children}
    </div>
  );
}
