/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect } from 'react';
import {
  buildNavigationUrl,
  buildTelHref,
  formatStraightLineDistance,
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

  const formattedDistance = formatStraightLineDistance(branch.distanceMeters);
  const telHref = buildTelHref(branch.phone);
  const navigationUrl = buildNavigationUrl(branch, userLocation);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="branch-detail-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/35 p-0 sm:p-4 overscroll-none"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-[26px] sm:rounded-[26px] bg-white shadow-[0_-12px_40px_rgba(6,26,14,0.22)] max-h-[68dvh] sm:max-h-[82dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle (Mobile Bottom Sheet Affordance) */}
        <div className="shrink-0 flex justify-center pt-2.5 pb-1 bg-white sm:hidden">
          <span className="h-1.5 w-11 rounded-full bg-gray-200" aria-hidden="true" />
        </div>

        {/* Hero Image Header */}
        <div className="relative shrink-0 h-44 w-full bg-[#E9F7EF] overflow-hidden">
          {branch.imageUrl ? (
            <img
              src={branch.imageUrl}
              alt={branch.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center tj-card-gradient text-white">
              <IconStore className="h-12 w-12 opacity-90" />
              <span className="mt-2 text-xs font-bold opacity-90">{branch.branchCode}</span>
            </div>
          )}

          {/* Top Overlay Badges & Close Button */}
          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {branch.isDemo ? (
                <span className="rounded-full bg-amber-400/95 px-2.5 py-1 text-[10px] font-black text-[#3B1D00] shadow-sm">
                  DEMO · ข้อมูลจำลอง
                </span>
              ) : (
                <span className="rounded-full bg-[#04A148]/95 px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm">
                  ข้อมูลสาขาจริง
                </span>
              )}
              <span className="rounded-full bg-[#0C2918]/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                {branch.branchCode}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดรายละเอียดสาขา"
              className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow-md hover:bg-white active:scale-95 transition"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Details Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
          {/* Title & Distance */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="branch-detail-title"
                className="text-base font-extrabold text-[#0C2918] leading-snug"
              >
                {branch.name}
              </h2>
              {branch.isDemo && (
                <p className="mt-1 text-[11px] font-semibold text-amber-700">
                  สาขานี้เป็นข้อมูลจำลองเพื่อทดสอบ UI ยังไม่ใช่พิกัดสาขาจริงของบริษัท
                </p>
              )}
            </div>

            {formattedDistance && (
              <div className="shrink-0 rounded-2xl bg-[#E9F7EF] border border-[#04A148]/20 px-3 py-1.5 text-right">
                <p className="text-xs font-extrabold text-[#027A36] tabular-nums">
                  ~{formattedDistance}
                </p>
                <p className="text-[9px] font-semibold text-[#027A36]/80">
                  ระยะเส้นตรง
                </p>
              </div>
            )}
          </div>

          {/* Info Cards */}
          <div className="space-y-2.5 rounded-2xl border border-[#04A148]/14 bg-[#F7FBF9] p-3.5">
            {/* Address */}
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#027A36] shadow-2xs border border-[#04A148]/12">
                <IconPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-gray-500">ที่อยู่สาขา</p>
                <p className="mt-0.5 text-xs font-semibold text-[#0C2918] leading-relaxed">
                  {branch.address}
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#04A148]/10">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#027A36] shadow-2xs border border-[#04A148]/12">
                <IconClock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-gray-500">เวลาเปิด-ปิด</p>
                <p className="mt-0.5 text-xs font-semibold text-[#0C2918]">
                  {branch.openingHours || 'สอบถามเวลาทำการที่สาขา'}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#04A148]/10">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#027A36] shadow-2xs border border-[#04A148]/12">
                <IconPhone className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-gray-500">เบอร์โทรศัพท์</p>
                <p className="mt-0.5 text-xs font-semibold text-[#0C2918] tabular-nums">
                  {branch.phone || 'ยังไม่มีข้อมูลเบอร์โทรศัพท์'}
                  {branch.isDemo && branch.phone ? ' (เบอร์ทดสอบ)' : ''}
                </p>
              </div>
            </div>
          </div>

          {/* Straight-line vs Driving Route Note */}
          <div className="flex items-start gap-2 rounded-xl bg-gray-50 px-3 py-2 text-[11px] text-gray-600">
            <IconInfo className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#04A148]" />
            <span>
              {formattedDistance
                ? `ระยะทาง ~${formattedDistance} เป็นระยะทางเส้นตรงโดยประมาณ กดปุ่ม “นำทาง” เพื่อดูเส้นทางและระยะทางขับรถจริงผ่าน Google Maps`
                : 'กดปุ่ม “นำทาง” เพื่อเปิดเส้นทางการเดินทางไปยังสาขาผ่าน Google Maps'}
            </span>
          </div>
        </div>

        {/* Fixed Action Footer */}
        <div className="shrink-0 border-t border-gray-100 bg-white px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-2 gap-2.5">
            {telHref ? (
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#027A36] bg-white py-3 text-xs font-extrabold text-[#027A36] hover:bg-[#E9F7EF] active:scale-[0.98] transition"
              >
                <IconPhone className="h-4 w-4" />
                <span>โทรออก</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-gray-100 py-3 text-xs font-bold text-gray-400 cursor-not-allowed"
              >
                <IconPhone className="h-4 w-4" />
                <span>ไม่มีเบอร์โทร</span>
              </button>
            )}

            <a
              href={navigationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#027A36] py-3 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(2,122,54,0.28)] hover:bg-[#025625] active:scale-[0.98] transition"
            >
              <IconNavigation className="h-4 w-4" />
              <span>นำทาง</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
