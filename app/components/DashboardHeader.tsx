'use client';

import { IconPin, IconRefresh } from './Icons';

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
    <header className="w-full flex items-center justify-between pb-3.5">
      {/* Brand Monogram & Name */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#062013] text-white font-black text-sm shadow-sm border border-emerald-700/50">
          TJ
        </div>
        <div>
          <h1 className="text-sm font-extrabold text-[#062013] tracking-tight leading-tight">
            TJ Member
          </h1>
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
            Tuenjai Panit Digital Card
          </p>
        </div>
      </div>

      {/* Right controls: Branch pill & Refresh button (NO EMOJIS) */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-700 shadow-sm border border-gray-100">
          <IconPin className="w-3.5 h-3.5 text-emerald-700" />
          <span className="truncate max-w-[120px]">{branchName}</span>
        </div>

        {/* Refresh Points Button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="รีเฟรชข้อมูลบัตร"
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm border border-gray-100 hover:text-emerald-800 hover:border-emerald-300 transition disabled:opacity-50"
        >
          <div className={isRefreshing ? 'animate-spin text-emerald-700' : ''}>
            <IconRefresh className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>
    </header>
  );
}
