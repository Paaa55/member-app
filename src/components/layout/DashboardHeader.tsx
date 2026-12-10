'use client';

import { useEffect, useState } from 'react';
import { IconRefresh } from '@/components/ui/Icons';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';

interface DashboardHeaderProps {
  isRefreshing: boolean;
  onRefresh: () => void;
}

export default function DashboardHeader({
  isRefreshing,
  onRefresh,
}: DashboardHeaderProps) {
  const [isAbsorbing, setIsAbsorbing] = useState(false);

  useEffect(() => {
    let timer = 0;
    const handleAbsorb = () => {
      setIsAbsorbing(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsAbsorbing(false), 560);
    };

    window.addEventListener('tj:brand-icon-absorb', handleAbsorb);
    return () => {
      window.removeEventListener('tj:brand-icon-absorb', handleAbsorb);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#04A148]/10 pt-[env(safe-area-inset-top)] shadow-[0_1px_8px_rgba(12,41,24,0.03)]">
      <div className="max-w-md mx-auto px-4 py-1.5 flex items-center justify-between gap-2">
        {/* Compact Brand Emblem (Target for LiquidSplashReveal) & Tagline (avoids duplicating LINE navbar title) */}
        <div className="flex items-center gap-2 min-w-0">
          <div
            data-tj-brand-icon="true"
            className={`relative shrink-0 ${isAbsorbing ? 'tj-icon-absorb' : ''}`}
          >
            {isAbsorbing && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-xl border-2 border-[#04A148]/65 tj-icon-splash-ring"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-xl border border-[#04A148]/40 tj-icon-splash-ring"
                  style={{ animationDelay: '110ms' }}
                />
              </>
            )}
            <TuenjaiLogo
              variant="icon"
              priority
              className="h-8 w-8 aspect-square shrink-0 rounded-[10px] shadow-[0_3px_10px_rgba(4,161,72,0.2)] ring-1 ring-[#04A148]/20"
            />
          </div>
          <div className="min-w-0 leading-none">
            <h1 className="text-[13px] font-extrabold text-[#0C2918] tracking-tight leading-tight truncate">
              TJ Member
            </h1>
            <p className="text-[10px] font-semibold text-[#027A36] leading-tight truncate">
              ครบดี ถูกดี คู่ชุมชน
            </p>
          </div>
        </div>

        {/* Right control: Compact Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="รีเฟรชข้อมูลบัตร"
          aria-label="รีเฟรชข้อมูลบัตร"
          type="button"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#143723] border border-gray-200/90 shadow-2xs hover:text-[#027A36] hover:border-[#04A148]/45 active:scale-95 transition disabled:opacity-50"
        >
          <div className={isRefreshing ? 'animate-spin text-[#04A148]' : ''}>
            <IconRefresh className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>
    </header>
  );
}
