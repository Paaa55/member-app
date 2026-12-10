/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect } from 'react';
import {
  buildNavigationUrl,
  buildTelHref,
  formatDistance,
  formatDrivingDuration,
} from '@/lib/geo';
import { BranchWithDistance, UserLocation } from '@/types/branch';
import {
  IconClock,
  IconClose,
  IconInfo,
  IconNavigation,
  IconPhone,
  IconPin,
  IconStore,
} from '@/components/ui/Icons';

interface BranchDetailSheetProps {
  branch: BranchWithDistance | null;
  userLocation: UserLocation | null;
  onClose: () => void;
}

export default function BranchDetailSheet({
  branch,
  userLocation,
  onClose,
}: BranchDetailSheetProps) {
  useEffect(() => {
    if (!branch) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [branch, onClose]);

  if (!branch) return null;

  const formattedDistance = formatDistance(branch.distanceMeters);
  const formattedDuration = formatDrivingDuration(branch.durationSeconds);
  const isDriving = branch.distanceSource === 'driving';
  const telHref = buildTelHref(branch.phone);
  const navigationUrl = buildNavigationUrl(branch, userLocation);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="branch-detail-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/80 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Top Header (Matches Promotion Detail Modal) */}
        <div className="shrink-0 flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-white">
          <h4
            id="branch-detail-title"
            className="text-sm font-extrabold text-[#0C2918] truncate pr-3"
          >
            รายละเอียดสาขา
          </h4>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดรายละเอียดสาขา"
            className="shrink-0 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body (Matches Promotion Detail Modal) */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
          {/* Framed Branch Image Banner */}
          <div className="overflow-hidden rounded-[20px] tj-surface-shadow border border-[#04A148]/12 bg-white">
            {branch.imageUrl ? (
              <img
                src={branch.imageUrl}
                alt={branch.name}
                className="block w-full aspect-[640/340] object-cover"
              />
            ) : (
              <div className="flex w-full aspect-[640/340] flex-col items-center justify-center tj-card-gradient text-white">
                <IconStore className="h-12 w-12 opacity-90" />
                <span className="mt-2 text-xs font-bold opacity-90">{branch.branchCode}</span>
              </div>
            )}
          </div>

          <div className="space-y-3.5">
            {/* Badge & Distance Row */}
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                  branch.isDemo
                    ? 'bg-amber-50 border-amber-200 text-amber-800'
                    : 'bg-[#E9F7EF] border-[#04A148]/20 text-[#027A36]'
                }`}
              >
                {branch.isDemo
                  ? `Demo · ${branch.branchCode}`
                  : `เปิดให้บริการ · ${branch.branchCode}`}
              </span>

              <span className="text-[11px] font-semibold text-[#027A36] tabular-nums">
                {formattedDistance
                  ? isDriving
                    ? formattedDuration
                      ? `${formattedDistance} · ขับรถ ${formattedDuration}`
                      : `${formattedDistance} (ระยะขับรถ)`
                    : `~${formattedDistance} (ระยะเส้นตรง)`
                  : branch.openingHours || 'เปิดบริการทุกวัน'}
              </span>
            </div>

            {/* Branch Name & Address */}
            <div>
              <h4 className="text-base font-extrabold text-[#0C2918] leading-snug">
                {branch.name}
              </h4>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                {branch.address}
              </p>
            </div>

            {/* Mint Info Box (Matches Promotion Highlights Card) */}
            <div className="rounded-[20px] bg-[#F4FBF6] border border-[#04A148]/15 p-3.5 space-y-2.5">
              <p className="text-xs font-bold text-[#0C2918]">ข้อมูลติดต่อและเวลาทำการ</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2.5 text-xs text-[#1D3B29]">
                  <IconPin className="w-3.5 h-3.5 text-[#04A148] shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-[#1D3B29]">
                  <IconClock className="w-3.5 h-3.5 text-[#04A148] shrink-0 mt-0.5" />
                  <span>{branch.openingHours || 'สอบถามเวลาทำการที่สาขา'}</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-[#1D3B29] tabular-nums">
                  <IconPhone className="w-3.5 h-3.5 text-[#04A148] shrink-0 mt-0.5" />
                  <span>
                    {branch.phone || 'ยังไม่มีข้อมูลเบอร์โทรศัพท์'}
                    {branch.isDemo && branch.phone ? ' (เบอร์ทดสอบ)' : ''}
                  </span>
                </li>
                {formattedDistance && (
                  <li className="flex items-start gap-2.5 text-[11px] text-gray-600 pt-1 border-t border-[#04A148]/10">
                    <IconInfo className="w-3.5 h-3.5 text-[#04A148] shrink-0 mt-0.5" />
                    <span>
                      {isDriving
                        ? `ระยะทางขับรถจริง ${formattedDistance}${
                            formattedDuration ? ` (ประมาณ ${formattedDuration})` : ''
                          } คำนวณจากเส้นทางถนน Mapbox`
                        : `ระยะทาง ~${formattedDistance} เป็นระยะทางเส้นตรงโดยประมาณ กด “นำทาง” เพื่อดูเส้นทางขับรถจริงผ่าน Google Maps`}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Fixed Bottom Footer (Matches Promotion Detail Modal) */}
        <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white">
          <div className="grid grid-cols-2 gap-2.5">
            {telHref ? (
              <a
                href={telHref}
                className="flex items-center justify-center gap-1.5 rounded-2xl border border-[#04A148]/25 bg-[#F4FBF6] hover:bg-[#E9F7EF] active:scale-[0.98] py-3 text-sm font-bold text-[#027A36] transition"
              >
                <IconPhone className="w-4 h-4" />
                <span>โทรออก</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="flex items-center justify-center gap-1.5 rounded-2xl border border-gray-200 bg-gray-100 py-3 text-sm font-bold text-gray-400 cursor-not-allowed"
              >
                <IconPhone className="w-4 h-4" />
                <span>ไม่มีเบอร์โทร</span>
              </button>
            )}

            <a
              href={navigationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3 text-sm font-bold text-white transition"
            >
              <IconNavigation className="w-4 h-4" />
              <span>นำทาง</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
