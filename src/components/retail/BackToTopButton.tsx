'use client';

import { useState } from 'react';

interface BackToTopButtonProps {
  className?: string;
}

export default function BackToTopButton({ className = '' }: BackToTopButtonProps) {
  const [isLaunching, setIsLaunching] = useState(false);

  const handleScrollTop = () => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced) {
      setIsLaunching(true);
      window.setTimeout(() => setIsLaunching(false), 500);
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="เลื่อนกลับขึ้นด้านบนของหน้า"
      className={`group inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-[#FFF08A] hover:border-[#FFF08A] hover:text-[#062E18] active:scale-95 px-3.5 py-1.5 text-[11px] font-extrabold text-white transition-all duration-300 ${className}`}
    >
      <span>ขึ้นด้านบน</span>
      <svg
        className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 ${
          isLaunching ? '-translate-y-1.5 scale-110' : ''
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.4}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
