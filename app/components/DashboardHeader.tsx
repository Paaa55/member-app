'use client';

import { IconPin, IconRefresh } from './Icons';
import TuenjaiLogo from './TuenjaiLogo';

interface DashboardHeaderProps {
  branchName?: string;
  isRefreshing: boolean;
  onRefresh: () => void;
}

export default function DashboardHeader({
  branchName = 'สาขาสำนักงานใหญ่',
  isRefreshing,
  onRefresh,
}: DashboardHeaderProps) {
  return (
    <header className="w-full flex items-center justify-between gap-2 pb-3">
      {/* Tuenjai Brand Logo & Label */}
      <div className="flex items-center gap-2.5 min-w-0">
        <TuenjaiLogo variant="header" priority />
        <div className="min-w-0">
          <h1 className="text-sm font-extrabold text-[#0C2918] tracking-tight leading-tight truncate">
            เตือนใจ Member
          </h1>
          <p className="text-[10px] font-semibold text-[#027A36] tracking-wide truncate">
            ครบดี ถูกดี คู่ชุมชน
          </p>
        </div>
      </div>

      {/* Right controls: Branch pill & Refresh button */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#183524] tj-surface-shadow border border-[#04A148]/15">
          <IconPin className="w-3.5 h-3.5 text-[#04A148] shrink-0" />
          <span className="truncate max-w-[104px] sm:max-w-[125px]">{branchName}</span>
        </div>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="รีเฟรชข้อมูลบัตร"
          aria-label="รีเฟรชข้อมูลบัตร"
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#1E402C] tj-surface-shadow border border-[#04A148]/15 hover:text-[#027A36] hover:border-[#04A148]/40 active:scale-95 transition disabled:opacity-50"
        >
          <div className={isRefreshing ? 'animate-spin text-[#04A148]' : ''}>
            <IconRefresh className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>
    </header>
  );
}
