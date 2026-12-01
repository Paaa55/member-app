/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { Member } from '../types/member';
import { formatMemberCode } from '../utils/formatters';
import Barcode from './Barcode';
import TuenjaiLogo from './TuenjaiLogo';
import {
  IconCopy,
  IconCheck,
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

  const rawMemberCode = member.memberCode || member.id.slice(0, 8).toUpperCase();
  const displayMemberCode = formatMemberCode(member.memberCode);

  const handleCopyCode = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (member.memberCode) {
      try {
        await navigator.clipboard.writeText(member.memberCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Fallback for older browsers
      }
    }
  };

  return (
    <section
      aria-label="บัตรสมาชิกดิจิทัล เตือนใจ Member"
      className="relative w-full overflow-hidden rounded-[26px] tj-card-gradient tj-card-shadow text-white border border-white/25"
    >
      {/* Subtle Signature Lighting & Micro-Grid */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-[#02471F]/45 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-20 tj-card-mesh" />

      {/* Top Accent Ribbon echoing the logo's red swoosh */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-white/30 via-[#E61E2A]/85 to-amber-300/75" />

      <div className="relative p-4 sm:p-5 flex flex-col">
        {/* Top Row: Official Tuenjai Logo & Card Label */}
        <div className="flex items-center justify-between gap-3">
          <TuenjaiLogo variant="card" priority />
          <span className="rounded-full bg-[#013B19]/45 px-3 py-1 text-[10px] font-bold tracking-wider text-white/95 border border-white/20 uppercase">
            MEMBER CARD
          </span>
        </div>

        {/* Frosted Member Profile & Points Strip */}
        <div className="mt-3.5 rounded-2xl bg-[#013A18]/35 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              {linePictureUrl ? (
                <img
                  src={linePictureUrl}
                  alt={member.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white/80 shadow-md"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#025625] ring-2 ring-white/50 text-white font-bold text-base">
                  {member.name.charAt(0) || 'ต'}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-white tracking-tight truncate">
                {member.name}
              </h2>
              {lineDisplayName && lineDisplayName !== member.name && (
                <p className="text-[11px] text-emerald-100/90 truncate">
                  LINE: {lineDisplayName}
                </p>
              )}

              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="font-mono text-xs font-semibold text-white/95 tracking-wider">
                  {displayMemberCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  type="button"
                  title="คัดลอกรหัสสมาชิก"
                  aria-label="คัดลอกรหัสสมาชิก"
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
          </div>

          {/* Points Balance */}
          <div className="text-right pl-2.5 shrink-0 border-l border-white/15">
            <span className="text-[10px] font-semibold text-emerald-100/95 tracking-wide block">
              คะแนนสะสม
            </span>
            <div className="flex items-baseline justify-end gap-1 mt-0.5">
              <span className="text-2xl font-black text-[#FFE066] tracking-tight tabular-nums">
                {member.currentPoints.toLocaleString()}
              </span>
              <span className="text-[11px] font-semibold text-white/90">แต้ม</span>
            </div>
          </div>
        </div>

        {/* 1D Linear Barcode Plate (Clean, High Optical Contrast, Barcode Only) */}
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
          className="group cursor-pointer mt-3.5 rounded-2xl bg-white px-4 pt-3.5 pb-3 shadow-[0_10px_24px_rgba(2,56,24,0.2)] border border-white flex flex-col items-center transition-transform active:scale-[0.99]"
        >
          <div className="w-full flex flex-col items-center justify-center">
            <Barcode
              value={rawMemberCode}
              width={2.15}
              height={58}
              displayValue={false}
              lineColor="#0B2214"
              className="w-full h-14 max-w-[290px]"
            />
            <p className="font-mono text-sm sm:text-base font-extrabold tracking-[0.26em] text-[#0C2918] mt-1.5">
              {displayMemberCode}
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
