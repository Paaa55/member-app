/* eslint-disable @next/next/no-img-element */
'use client';

import { formatDistance, formatDrivingDuration } from '@/lib/geo';
import { BranchWithDistance } from '@/types/branch';
import {
  IconChevronRight,
  IconClock,
  IconPin,
  IconSearch,
  IconStore,
} from '@/components/ui/Icons';

interface BranchListProps {
  branches: BranchWithDistance[];
  selectedBranchId: string | null;
  isLoading: boolean;
  searchQuery: string;
  onSelectBranch: (branch: BranchWithDistance) => void;
  onClearSearch: () => void;
}

export default function BranchList({
  branches,
  selectedBranchId,
  isLoading,
  searchQuery,
  onSelectBranch,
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
              <div className="h-18 w-18 shrink-0 rounded-2xl bg-[#E9F7EF]" />
              <div className="flex-1 space-y-2 py-0.5">
                <div className="h-3.5 w-3/4 rounded-full bg-gray-200" />
                <div className="h-3 w-full rounded-full bg-gray-100" />
                <div className="h-3 w-1/2 rounded-full bg-[#E9F7EF]" />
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
        <div className="mx-auto mb-3 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#E9F7EF] text-[#027A36]">
          <IconSearch className="h-6 w-6" />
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
            className="mt-4 inline-flex items-center justify-center rounded-2xl bg-[#027A36] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#025625] active:scale-95 transition"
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
          <button
            key={branch.id}
            type="button"
            onClick={() => onSelectBranch(branch)}
            aria-pressed={isSelected}
            className={`group w-full text-left rounded-[20px] border p-3 transition active:scale-[0.99] tj-surface-shadow ${
              isSelected
                ? 'border-[#04A148] bg-[#F2FBF6] ring-2 ring-[#04A148]/20'
                : 'border-[#04A148]/14 bg-white hover:border-[#04A148]/35 hover:bg-[#FAFDFA]'
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Branch Thumbnail */}
              <div className="relative h-19 w-19 shrink-0 overflow-hidden rounded-2xl border border-[#04A148]/15 bg-[#E9F7EF]">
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
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    {/* Data source status pill */}
                    <div className="mb-1 flex flex-wrap items-center gap-1.5">
                      {branch.isDemo ? (
                        <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                          Demo · ข้อมูลจำลอง
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-[#E9F7EF] px-2 py-0.5 text-[10px] font-extrabold text-[#027A36]">
                          สาขาเปิดให้บริการ
                        </span>
                      )}
                      <span className="text-[10px] font-semibold text-gray-400">
                        {branch.branchCode}
                      </span>
                    </div>

                    <h3 className="text-[13px] font-extrabold text-[#0C2918] leading-snug line-clamp-1">
                      {branch.name}
                    </h3>
                  </div>

                  {/* Driving / Fallback Distance Pill */}
                  {formattedDistance && (
                    <div className="shrink-0 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7EF] border border-[#04A148]/22 px-2.5 py-1 text-[11px] font-extrabold text-[#027A36] tabular-nums">
                        <IconPin className="h-3 w-3 shrink-0" />
                        <span>{isDriving ? formattedDistance : `~${formattedDistance}`}</span>
                      </span>
                      <span className="mt-0.5 block text-[9px] font-medium text-gray-500">
                        {isDriving
                          ? formattedDuration
                            ? `ขับรถ ${formattedDuration}`
                            : 'ระยะขับรถ'
                          : 'ระยะเส้นตรง'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Address */}
                <p className="mt-1 text-[11px] leading-relaxed text-gray-600 line-clamp-2">
                  {branch.address}
                </p>

                {/* Opening Hours + Tap Cue */}
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#027A36] truncate">
                    <IconClock className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {branch.openingHours || 'สอบถามเวลาทำการที่สาขา'}
                    </span>
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-[#027A36] group-hover:translate-x-0.5 transition-transform">
                    <span>ดูรายละเอียด</span>
                    <IconChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </section>
  );
}
