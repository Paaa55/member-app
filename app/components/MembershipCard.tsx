/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Member } from '../types/member';
import { formatMemberCode, generateMemberQrPayload, getMemberTier } from '../utils/formatters';
import Barcode from './Barcode';
import TuenjaiLogo from './TuenjaiLogo';
import {
  IconBarcode,
  IconQrCode,
  IconCopy,
  IconCheck,
  IconMaximize,
  IconInfo,
  IconCrown,
  IconStar,
} from './Icons';

interface MembershipCardProps {
  member: Member;
  linePictureUrl?: string;
  lineDisplayName?: string;
  onExpandScanner: (initialTab?: 'barcode' | 'qr') => void;
  onOpenSecurityModal: () => void;
}

export default function MembershipCard({
  member,
  linePictureUrl,
  lineDisplayName,
  onExpandScanner,
  onOpenSecurityModal,
}: MembershipCardProps) {
  const [copied, setCopied] = useState(false);
  const [codeType, setCodeType] = useState<'barcode' | 'qr'>('barcode');

  const tier = getMemberTier(member.currentPoints);
  const qrPayload = generateMemberQrPayload(member);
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
      className="relative w-full overflow-hidden rounded-[28px] tj-card-gradient tj-card-shadow text-white border border-white/25 transition-all duration-300"
    >
      {/* Subtle Signature Lighting & Micro-Grid */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-[#02471F]/45 blur-3xl" />
      <div className="pointer-events-none absolute right-6 bottom-24 h-24 w-24 rounded-full bg-[#E61E2A]/15 blur-2xl" />
      <div className="pointer-events-none absolute inset-0 opacity-20 tj-card-mesh" />

      {/* Top Accent Ribbon echoing the logo's red swoosh */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-white/30 via-[#E61E2A]/85 to-amber-300/75" />

      <div className="relative p-5 sm:p-6 flex flex-col justify-between">
        {/* Top Header: Official Tuenjai Logo + Tier Badge */}
        <div className="flex items-center justify-between gap-3">
          <TuenjaiLogo variant="card" priority />

          {/* Right Header: Tier Badge */}
          <div className="flex flex-col items-end gap-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#013B19]/60 px-3 py-1 border border-amber-300/45 backdrop-blur-md shadow-sm">
              <IconCrown className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="text-[11px] font-bold text-amber-100 tracking-wide uppercase">
                {tier.name}
              </span>
            </div>
            <span className="text-[10px] font-semibold text-white/85 tracking-wider pr-1">
              DIGITAL MEMBER CARD
            </span>
          </div>
        </div>

        {/* Frosted Member Profile & Points Strip (High Contrast >= 7:1) */}
        <div className="mt-4 rounded-2xl bg-[#013A18]/35 border border-white/15 px-3.5 py-3 backdrop-blur-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* LINE Avatar or Monogram */}
            <div className="relative shrink-0">
              {linePictureUrl ? (
                <img
                  src={linePictureUrl}
                  alt={member.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/80 shadow-md"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#025625] ring-2 ring-white/50 text-white font-bold text-base">
                  {member.name.charAt(0) || 'M'}
                </div>
              )}
              <span
                title="เชื่อมต่อ LINE แล้ว"
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#4ADE80] border-2 border-[#025625]"
              />
            </div>

            {/* Member Name & Code */}
            <div className="min-w-0">
              <h2 className="text-base font-bold text-white tracking-tight truncate">
                {member.name}
              </h2>
              {lineDisplayName && lineDisplayName !== member.name && (
                <p className="text-[11px] text-emerald-100/90 truncate">
                  LINE: {lineDisplayName}
                </p>
              )}

              {/* Member Code with Copy Button */}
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
          <div className="text-right pl-2 shrink-0 border-l border-white/15">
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

        {/* Barcode Presentation Plate (High Optical Contrast for POS Scanners) */}
        <div className="mt-4 rounded-2xl bg-white p-3.5 sm:p-4 shadow-[0_12px_28px_rgba(2,56,24,0.22)] border border-white flex flex-col items-center">
          {/* Segmented Switch: Barcode vs QR Code */}
          <div className="w-full flex items-center justify-between mb-2.5 pb-2 border-b border-gray-100">
            <div className="inline-flex rounded-xl bg-[#EDF5F0] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setCodeType('barcode')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[11px] font-bold transition ${
                  codeType === 'barcode'
                    ? 'bg-[#027A36] text-white shadow-sm'
                    : 'text-[#365443] hover:text-[#0C2918]'
                }`}
              >
                <IconBarcode className="w-3.5 h-3.5" />
                <span>บาร์โค้ดเส้น</span>
              </button>

              <button
                type="button"
                onClick={() => setCodeType('qr')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[11px] font-bold transition ${
                  codeType === 'qr'
                    ? 'bg-[#027A36] text-white shadow-sm'
                    : 'text-[#365443] hover:text-[#0C2918]'
                }`}
              >
                <IconQrCode className="w-3.5 h-3.5" />
                <span>คิวอาร์โค้ด</span>
              </button>
            </div>

            {/* Tap to Enlarge Button */}
            <button
              onClick={() => onExpandScanner(codeType)}
              type="button"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#027A36] hover:text-[#025625] transition px-1.5 py-1 rounded-lg hover:bg-[#E9F7EF]"
              title="ขยายเต็มจอสำหรับแคชเชียร์"
            >
              <IconMaximize className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ขยายเต็มจอ</span>
            </button>
          </div>

          {/* Interactive Barcode / QR Target Area */}
          <div
            onClick={() => onExpandScanner(codeType)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onExpandScanner(codeType);
              }
            }}
            className="group cursor-pointer w-full flex flex-col items-center justify-center py-1 transition-transform active:scale-[0.99] rounded-xl"
            role="button"
            tabIndex={0}
            aria-label="แตะเพื่อขยายสำหรับสแกนที่แคชเชียร์"
          >
            {codeType === 'barcode' ? (
              <div className="w-full flex flex-col items-center justify-center px-2 py-1">
                <Barcode
                  value={rawMemberCode}
                  width={2.1}
                  height={56}
                  displayValue={false}
                  lineColor="#0B2214"
                  className="w-full h-14 max-w-[280px]"
                />
                <p className="font-mono text-sm sm:text-base font-extrabold tracking-[0.25em] text-[#0C2918] mt-2">
                  {displayMemberCode}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-1">
                <div className="bg-white p-1 rounded-xl">
                  <QRCodeSVG
                    value={qrPayload}
                    size={140}
                    level="M"
                    includeMargin={false}
                    fgColor="#0B2214"
                    className="w-36 h-36"
                  />
                </div>
                <p className="font-mono text-xs sm:text-sm font-bold tracking-widest text-[#0C2918] mt-2">
                  {displayMemberCode}
                </p>
              </div>
            )}

            {/* Tap Hint */}
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-3 py-1 text-[11px] font-semibold text-[#027A36] group-hover:bg-[#DAF2E4] transition">
              <span>แตะเพื่อขยายหน้าจอสำหรับสแกนที่จุดชำระเงิน</span>
            </div>
          </div>

          {/* Bottom Security Row */}
          <div className="mt-3 pt-2.5 border-t border-gray-100 w-full flex items-center justify-between text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#04A148]" />
              <span>รหัสสมาชิก เตือนใจ Member</span>
            </span>
            <button
              onClick={onOpenSecurityModal}
              type="button"
              className="text-[#027A36] hover:text-[#025625] font-semibold underline underline-offset-2 flex items-center gap-1"
            >
              <span>ความปลอดภัย</span>
              <IconInfo className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card Footer Bar */}
        <div className="mt-3.5 flex items-center justify-between text-[11px] text-white/95 pt-0.5">
          <div className="flex items-center gap-1.5 font-medium">
            <IconStar className="w-3.5 h-3.5 text-[#FFE066]" />
            <span>ใช้สะสมแต้มได้ทุกสาขาในเครือเตือนใจ</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#013A18]/45 px-2.5 py-0.5 font-semibold text-white border border-white/15">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            <span>{member.status === 'ACTIVE' ? 'พร้อมใช้งาน' : member.status}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
