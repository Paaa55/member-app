/* eslint-disable @next/next/no-img-element */
'use client';

import { formatDistance, formatDrivingDuration } from '@/lib/geo';
import { BranchWithDistance } from '@/types/branch';
import {
  IconChevronRight,
  IconClock,
  IconSearch,
  IconStore,
} from '@/components/ui/Icons';

interface BranchListProps {
  branches: BranchWithDistance[];
  selectedBranchId: string | null;
  isLoading: boolean;
  searchQuery: string;
  onFocusBranch: (branch: BranchWithDistance) => void;
  onOpenBranchDetail: (branch: BranchWithDistance) => void;
  onClearSearch: () => void;
}

export default function BranchList({
  branches,
  selectedBranchId,
  isLoading,
  searchQuery,
  onFocusBranch,
  onOpenBranchDetail,
  onClearSearch,
}: BranchListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2.5" aria-label="กำลังโหลดรายการสาขา">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-[20px] border border-[#04A148]/12 bg-white p-3.5 tj-surface-shadow"
          >
            <div className="flex gap-3">
              <div className="h-18 w-18 shrink-0 rounded-xl bg-[#E9F7EF]" />
              <div className="flex-1 space-y-2 py-0.5">
                <div className="h-3.5 w-3/4 rounded-lg bg-gray-200" />
                <div className="h-3 w-full rounded-lg bg-gray-100" />
                <div className="h-3 w-1/2 rounded-lg bg-[#E9F7EF]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (branches.length === 0) {
    return (
      <div className="rounded-[20px] border border-[#04A148]/14 bg-white px-5 py-9 text-center tj-surface-shadow">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36]">
          <IconSearch className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-extrabold text-[#0C2918]">ไม่พบสาขาที่ค้นหา</h3>
        <p className="mt-1 text-xs leading-relaxed text-gray-500">
          {searchQuery
            ? `ไม่พบสาขาที่ตรงกับคำค้นหา “${searchQuery}” ลองใช้คำค้นหาอื่นหรือดูสาขาทั้งหมด`
            : 'ยังไม่มีข้อมูลสาขาที่เปิดให้บริการในขณะนี้'}
        </p>
        {searchQuery && (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#027A36] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#025625] active:scale-95 transition"
          >
            แสดงสาขาทั้งหมด
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-label="รายการสาขาใกล้ฉัน" className="space-y-2.5">
      {branches.map((branch) => {
        const isSelected = branch.id === selectedBranchId;
        const formattedDistance = formatDistance(branch.distanceMeters);
        const formattedDuration = formatDrivingDuration(branch.durationSeconds);
        const isDriving = branch.distanceSource === 'driving';

        return (
          <div
            key={branch.id}
            role="button"
            tabIndex={0}
            onClick={() => onFocusBranch(branch)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onFocusBranch(branch);
              }
            }}
            aria-pressed={isSelected}
            className={`group w-full cursor-pointer text-left rounded-[20px] border p-3 transition active:scale-[0.99] tj-surface-shadow ${
              isSelected
                ? 'border-[#04A148] bg-[#F2FBF6] ring-2 ring-[#04A148]/20'
                : 'border-[#04A148]/14 bg-white hover:border-[#04A148]/35 hover:bg-[#FAFDFA]'
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Branch Thumbnail */}
              <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl border border-[#04A148]/14 bg-[#E9F7EF]">
                {branch.imageUrl ? (
                  <img
                    src={branch.imageUrl}
                    alt={branch.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#027A36]">
                    <IconStore className="h-7 w-7" />
                  </div>
                )}
              </div>

              {/* Branch Details */}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <h3 className="text-[13px] font-extrabold text-[#0C2918] leading-snug line-clamp-1">
                      {branch.name}
                    </h3>
                    <p className="mt-0.5 text-[10px] font-semibold text-gray-400">
                      {branch.branchCode}
                      {branch.isDemo ? ' · Demo' : ' · เปิดให้บริการ'}
                    </p>
                  </div>

                  {/* Clean Right-Aligned Distance Readout */}
                  {formattedDistance && (
                    <div className="shrink-0 text-right">
                      <span className="block text-xs font-extrabold text-[#027A36] tabular-nums leading-tight">
                        {isDriving ? formattedDistance : `~${formattedDistance}`}
                      </span>
                      <span className="mt-0.5 block text-[10px] font-medium text-gray-500">
                        {isDriving
                          ? formattedDuration || 'ระยะขับรถ'
                          : 'เส้นตรง'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Address */}
                <p className="mt-1.5 text-[11px] leading-relaxed text-gray-600 line-clamp-1">
                  {branch.address}
                </p>

                {/* Opening Hours + Dedicated "รายละเอียด" Button */}
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#027A36] truncate">
                    <IconClock className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {branch.openingHours || 'สอบถามเวลาทำการที่สาขา'}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenBranchDetail(branch);
                    }}
                    className="inline-flex shrink-0 items-center gap-0.5 rounded-lg bg-[#E9F7EF] px-2.5 py-1 text-[11px] font-extrabold text-[#027A36] hover:bg-[#027A36] hover:text-white active:scale-95 transition"
                  >
                    <span>รายละเอียด</span>
                    <IconChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
