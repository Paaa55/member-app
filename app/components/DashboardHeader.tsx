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
    <header className="w-full flex items-center justify-between gap-2.5 pb-3.5 pt-0.5">
      {/* Square Company Logo (width === height) & Brand Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <TuenjaiLogo
          variant="icon"
          priority
          className="h-10 w-10 aspect-square shrink-0 rounded-xl shadow-[0_4px_12px_rgba(4,161,72,0.22)] ring-1 ring-[#04A148]/20"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="text-[15px] font-extrabold text-[#0C2918] tracking-tight leading-tight truncate">
              เตือนใจ Member
            </h1>
          </div>
          <p className="text-[11px] font-semibold text-[#027A36] leading-tight mt-0.5 truncate">
            ครบดี ถูกดี คู่ชุมชน
          </p>
        </div>
      </div>

      {/* Right controls: Refined Branch Pill & Refresh Button */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="flex items-center gap-1.5 rounded-full bg-[#F2F9F5] px-3 py-1.5 text-[11px] font-bold text-[#143723] border border-[#04A148]/18">
          <IconPin className="w-3.5 h-3.5 text-[#04A148] shrink-0" />
          <span className="truncate max-w-[100px] sm:max-w-[122px]">{branchName}</span>
        </div>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="รีเฟรชข้อมูลบัตร"
          aria-label="รีเฟรชข้อมูลบัตร"
          type="button"
          className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white text-[#143723] border border-gray-200/90 shadow-xs hover:text-[#027A36] hover:border-[#04A148]/45 active:scale-95 transition disabled:opacity-50"
        >
          <div className={isRefreshing ? 'animate-spin text-[#04A148]' : ''}>
            <IconRefresh className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>
    </header>
  );
}
