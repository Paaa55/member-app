'use client';

import { BranchSortMode, GeolocationStatus } from '@/types/branch';
import {
  IconClose,
  IconInfo,
  IconLocate,
  IconPin,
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

  return (
    <section aria-label="ค้นหาและตัวกรองสาขา" className="space-y-2.5">
      {/* Search Box (16px font size prevents iOS Safari / LINE WebView auto-zoom on focus) */}
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[#027A36]">
          <IconSearch className="h-4.5 w-4.5" />
        </span>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="ค้นหาชื่อสาขา หรือที่อยู่..."
          aria-label="ค้นหาชื่อสาขา"
          className="w-full rounded-[20px] border border-[#04A148]/20 bg-white py-3 pl-10 pr-10 text-[16px] leading-snug font-medium text-[#0C2918] placeholder:text-sm placeholder:text-gray-400 tj-surface-shadow focus:border-[#04A148] transition"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="ล้างคำค้นหา"
            className="absolute inset-y-0 right-2.5 my-auto flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition"
          >
            <IconClose className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Filter Pills + Result Count */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (!hasUserLocation) {
                onRequestLocation();
              }
              onChangeSortMode('distance');
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
              sortMode === 'distance'
                ? 'bg-[#027A36] text-white shadow-[0_4px_12px_rgba(2,122,54,0.28)]'
                : 'bg-white text-[#143723] border border-[#04A148]/20 hover:bg-[#E9F7EF]'
            }`}
          >
            <IconLocate className="h-3.5 w-3.5" />
            <span>เรียงตามระยะทาง</span>
          </button>

          <button
            type="button"
            onClick={onShowAllBranches}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
              sortMode === 'all' && !searchQuery
                ? 'bg-[#027A36] text-white shadow-[0_4px_12px_rgba(2,122,54,0.28)]'
                : 'bg-white text-[#143723] border border-[#04A148]/20 hover:bg-[#E9F7EF]'
            }`}
          >
            <IconPin className="h-3.5 w-3.5" />
            <span>สาขาทั้งหมด ({totalCount})</span>
          </button>
        </div>

        <span className="shrink-0 text-[11px] font-bold text-[#027A36]">
          พบ {matchedCount} สาขา
        </span>
      </div>

      {/* Geolocation Requesting Pill */}
      {geoStatus === 'requesting' && !hasUserLocation && (
        <div className="flex items-center gap-2 rounded-[20px] border border-[#04A148]/18 bg-[#E9F7EF]/85 px-3.5 py-2.5 text-xs font-semibold text-[#025625]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#04A148] animate-ping" />
          <span>กำลังขออนุญาตและตรวจจับตำแหน่งปัจจุบันของคุณ...</span>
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
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-2xl bg-amber-600 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-amber-700 active:scale-95 transition"
                >
                  <IconLocate className="h-3.5 w-3.5" />
                  <span>ลองระบุตำแหน่งอีกครั้ง</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Distance Calculation Status / Source Note */}
      {hasUserLocation && (
        <p className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-gray-500">
          <IconInfo className="h-3.5 w-3.5 shrink-0 text-[#04A148]" />
          <span>
            {isCalculatingDriving
              ? 'กำลังคำนวณระยะทางตามเส้นทางจริง...'
              : hasDrivingDistances
                ? 'ระยะทางและเวลาคำนวณตามเส้นทางขับรถจริง (Mapbox)'
                : 'ระยะทางที่แสดงเป็นระยะทางเส้นตรงโดยประมาณ (ไม่สามารถคำนวณเส้นทางถนนได้ชั่วคราว)'}
          </span>
        </p>
      )}
    </section>
  );
}
