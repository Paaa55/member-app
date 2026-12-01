/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { Member } from '../types/member';
import {
  formatDisplayPhone,
  formatMemberCode,
  getMemberBarcodePhone,
  getMemberTier,
} from '../utils/formatters';
import Barcode from './Barcode';
import {
  IconCopy,
  IconCheck,
  IconCrown,
  IconMaximize,
} from './Icons';

interface MembershipCardProps {
  member: Member;
  linePictureUrl?: string;
  lineDisplayName?: string;
  onExpandScanner: () => void;
}

export default function MembershipCard({
  member,
  linePictureUrl,
  lineDisplayName,
  onExpandScanner,
}: MembershipCardProps) {
  const [copied, setCopied] = useState(false);

  const tier = getMemberTier(member.currentPoints);
  const barcodePhone = getMemberBarcodePhone(member.phone);
  const barcodeValue = barcodePhone || member.memberCode || member.id.slice(0, 8).toUpperCase();
  const barcodeDisplayLabel = barcodePhone
    ? formatDisplayPhone(barcodePhone)
    : formatMemberCode(member.memberCode);
  const displayMemberCode = formatMemberCode(member.memberCode);

  const handleCopyValue = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(barcodeValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
    }
  };

  return (
    <section
      aria-label="บัตรสมาชิกดิจิทัล เตือนใจ Member"
      className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25"
    >
      {/* Background artwork matched directly from public/images/promos/promo-1.svg */}
      <svg
        viewBox="0 0 640 340"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="tjCardBg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#04A148" />
            <stop offset="55%" stopColor="#03873C" />
            <stop offset="100%" stopColor="#025E2A" />
          </linearGradient>
          <radialGradient id="tjCardGlow1" cx="82%" cy="28%" r="48%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="340" fill="url(#tjCardBg1)" />
        <rect width="640" height="340" fill="url(#tjCardGlow1)" />
        <circle cx="560" cy="70" r="110" fill="#ffffff" fillOpacity="0.08" />
        <circle cx="545" cy="270" r="85" fill="#E61E2A" fillOpacity="0.22" />
        <circle cx="48" cy="295" r="70" fill="#013D1A" fillOpacity="0.3" />
      </svg>

      <div className="relative p-4 flex flex-col">
        {/* Top Row: Member Profile (no duplicated company logo) + Member Tier Badge */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              {linePictureUrl ? (
                <img
                  src={linePictureUrl}
                  alt={member.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white/85 shadow-md"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#025625] ring-2 ring-white/60 text-white font-bold text-base">
                  {member.name.charAt(0) || 'ต'}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h2 className="text-[15px] font-extrabold text-white tracking-tight truncate leading-snug">
                {member.name}
              </h2>
              {lineDisplayName && lineDisplayName !== member.name ? (
                <p className="text-[11px] text-emerald-100/90 truncate">
                  LINE: {lineDisplayName}
                </p>
              ) : (
                <p className="text-[11px] text-emerald-100/90 font-mono tracking-wide truncate">
                  {displayMemberCode}
                </p>
              )}
            </div>
          </div>

          {/* Member Tier Badge */}
          <div className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#013B19]/60 px-3 py-1 border border-[#FFF08A]/55 backdrop-blur-md shadow-xs">
            <IconCrown className="w-3.5 h-3.5 text-[#FFF08A] shrink-0" />
            <span className="text-[11px] font-extrabold text-[#FFF7C2] tracking-wide">
              {tier.name}
            </span>
          </div>
        </div>

        {/* Frosted Summary Strip: Member Phone/Code + Points Balance */}
        <div className="mt-3 rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-semibold text-emerald-100/90 block">
              {barcodePhone ? 'เบอร์โทรสมาชิก' : 'รหัสสมาชิก'}
            </span>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="font-mono text-xs font-bold text-white tracking-wider">
                {barcodeDisplayLabel}
              </span>
              <button
                onClick={handleCopyValue}
                type="button"
                title={barcodePhone ? 'คัดลอกเบอร์โทรสมาชิก' : 'คัดลอกรหัสสมาชิก'}
                aria-label={barcodePhone ? 'คัดลอกเบอร์โทรสมาชิก' : 'คัดลอกรหัสสมาชิก'}
                className="inline-flex items-center justify-center rounded-md bg-white/15 p-1 hover:bg-white/25 transition text-white"
              >
                {copied ? (
                  <IconCheck className="w-3 h-3 text-[#86EFAC]" />
                ) : (
                  <IconCopy className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>

          <div className="text-right pl-3 shrink-0 border-l border-white/15">
            <span className="text-[10px] font-semibold text-emerald-100/90 block">
              คะแนนสะสม
            </span>
            <div className="flex items-baseline justify-end gap-1 mt-0.5">
              <span className="text-xl sm:text-2xl font-black text-[#FFF08A] tracking-tight tabular-nums leading-none">
                {member.currentPoints.toLocaleString()}
              </span>
              <span className="text-[11px] font-semibold text-white/95">แต้ม</span>
            </div>
          </div>
        </div>

        {/* 1D Linear Barcode Plate (Phone Number Barcode) */}
        <div
          onClick={onExpandScanner}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onExpandScanner();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="แตะเพื่อขยายบาร์โค้ดสำหรับสแกนที่แคชเชียร์"
          className="group cursor-pointer mt-3 rounded-2xl bg-white px-4 pt-3.5 pb-3 shadow-[0_10px_24px_rgba(2,56,24,0.2)] border border-white flex flex-col items-center transition-transform active:scale-[0.99]"
        >
          <div className="w-full flex flex-col items-center justify-center">
            <Barcode
              value={barcodeValue}
              width={2.15}
              height={56}
              displayValue={false}
              lineColor="#0B2214"
              className="w-full h-14 max-w-[290px]"
            />
            <p className="font-mono text-sm sm:text-base font-extrabold tracking-[0.22em] text-[#0C2918] mt-1.5">
              {barcodeDisplayLabel}
            </p>
          </div>

          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-3 py-1 text-[11px] font-bold text-[#027A36] group-hover:bg-[#DAF2E4] transition">
            <IconMaximize className="w-3 h-3" />
            <span>แตะเพื่อขยายบาร์โค้ดสำหรับสแกน</span>
          </div>
        </div>
      </div>
    </section>
  );
}
