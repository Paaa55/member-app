'use client';

import { BranchSortMode, GeolocationStatus } from '@/types/branch';
import {
  IconClose,
  IconInfo,
  IconLocate,
  IconSearch,
} from '@/components/ui/Icons';

interface BranchSearchFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortMode: BranchSortMode;
  onChangeSortMode: (mode: BranchSortMode) => void;
  totalCount: number;
  matchedCount: number;
  hasUserLocation: boolean;
  hasDrivingDistances: boolean;
  isCalculatingDriving: boolean;
  geoStatus: GeolocationStatus;
  geoErrorMessage: string | null;
  onRequestLocation: () => void;
  onShowAllBranches: () => void;
}

export default function BranchSearchFilter({
  searchQuery,
  onSearchChange,
  sortMode,
  onChangeSortMode,
  totalCount,
  matchedCount,
  hasUserLocation,
  hasDrivingDistances,
  isCalculatingDriving,
  geoStatus,
  geoErrorMessage,
  onRequestLocation,
  onShowAllBranches,
}: BranchSearchFilterProps) {
  const showGeoNotice =
    !hasUserLocation &&
    (geoStatus === 'denied' ||
      geoStatus === 'timeout' ||
      geoStatus === 'unavailable' ||
      geoStatus === 'unsupported' ||
      geoStatus === 'error');

  const isAllActive = sortMode === 'all' && !searchQuery;

  return (
    <section aria-label="ค้นหาและตัวกรองสาขา" className="space-y-2.5">
      {/* Unified Search + Segmented Control Card (clean visual rhythm, zero competing pills) */}
      <div className="rounded-[20px] border border-[#04A148]/14 bg-white p-2.5 tj-surface-shadow space-y-2">
        {/* Search Input (16px prevents iOS / LINE auto-zoom on focus) */}
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#027A36]">
            <IconSearch className="h-4 w-4" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ค้นหาชื่อสาขา หรือที่อยู่..."
            aria-label="ค้นหาชื่อสาขา"
            className="w-full rounded-xl bg-[#F4F8F5] py-2.5 pl-9 pr-9 text-[16px] leading-snug font-medium text-[#0C2918] placeholder:text-sm placeholder:text-gray-400 border border-transparent focus:border-[#04A148]/40 focus:bg-white transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="ล้างคำค้นหา"
              className="absolute inset-y-0 right-2 my-auto flex h-6 w-6 items-center justify-center rounded-lg bg-gray-200/80 text-gray-600 hover:bg-gray-300 transition"
            >
              <IconClose className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Clean 2-Option Segmented Control */}
        <div
          role="tablist"
          aria-label="การเรียงลำดับสาขา"
          className="grid grid-cols-2 gap-1 rounded-xl bg-[#EDF5F0] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isAllActive}
            onClick={() => {
              if (!hasUserLocation) {
                onRequestLocation();
              }
              onChangeSortMode('distance');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-[10px] py-2 text-xs font-bold transition active:scale-[0.98] ${
              !isAllActive
                ? 'bg-white text-[#027A36] shadow-[0_1px_4px_rgba(12,41,24,0.08)]'
                : 'text-[#3C5A47] hover:text-[#0C2918]'
            }`}
          >
            <IconLocate className="h-3.5 w-3.5 shrink-0" />
            <span>เรียงตามระยะทาง</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={isAllActive}
            onClick={onShowAllBranches}
            className={`flex items-center justify-center gap-1.5 rounded-[10px] py-2 text-xs font-bold transition active:scale-[0.98] ${
              isAllActive
                ? 'bg-white text-[#027A36] shadow-[0_1px_4px_rgba(12,41,24,0.08)]'
                : 'text-[#3C5A47] hover:text-[#0C2918]'
            }`}
          >
            <span>สาขาทั้งหมด ({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Geolocation Requesting Notice */}
      {geoStatus === 'requesting' && !hasUserLocation && (
        <div className="flex items-center gap-2 rounded-[20px] border border-[#04A148]/16 bg-[#E9F7EF]/85 px-3.5 py-2.5 text-xs font-semibold text-[#025625]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#04A148] animate-ping" />
          <span>กำลังค้นหาตำแหน่งปัจจุบันของคุณ...</span>
        </div>
      )}

      {/* Non-blocking Geolocation Permission / Timeout / Error Guidance Banner */}
      {showGeoNotice && (
        <div
          role="status"
          className="rounded-[20px] border border-amber-200 bg-amber-50/95 p-3.5 text-xs text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-amber-200/70 text-amber-800">
              <IconInfo className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-amber-950">
                {geoStatus === 'denied'
                  ? 'ยังไม่ได้เปิดสิทธิ์ตำแหน่ง (Location Permission)'
                  : geoStatus === 'timeout'
                    ? 'หมดเวลาการค้นหาตำแหน่ง'
                    : 'ไม่สามารถระบุตำแหน่งปัจจุบันได้'}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-amber-900/90">
                {geoErrorMessage}
              </p>
              {geoStatus !== 'unsupported' && (
                <button
                  type="button"
                  onClick={onRequestLocation}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-amber-700 active:scale-95 transition"
                >
                  <IconLocate className="h-3.5 w-3.5" />
                  <span>ลองระบุตำแหน่งอีกครั้ง</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quiet Single-Line Results Header */}
      <div className="flex items-center justify-between gap-2 px-1 pt-0.5">
        <span className="text-xs font-extrabold text-[#0C2918]">
          {!isAllActive && !searchQuery
            ? hasUserLocation
              ? `${matchedCount} สาขาที่ใกล้ที่สุด`
              : `แสดง ${matchedCount} สาขา`
            : `พบ ${matchedCount} สาขา`}
        </span>

        {hasUserLocation && (
          <span className="text-[11px] font-medium text-gray-500">
            {isCalculatingDriving
              ? 'กำลังคำนวณระยะทางจริง...'
              : hasDrivingDistances
                ? 'ระยะทางขับรถจริง'
                : 'ระยะเส้นตรงโดยประมาณ'}
          </span>
        )}
      </div>
    </section>
  );
}
