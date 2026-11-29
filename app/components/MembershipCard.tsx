/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Member } from '../types/member';
import { formatMemberCode, generateMemberQrPayload, getMemberTier } from '../utils/formatters';
import Barcode from './Barcode';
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
  // Default to 1D Linear Barcode as requested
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
    <div className="relative w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#062013] via-[#0B351E] to-[#04150B] text-white shadow-[0_20px_50px_rgba(6,32,19,0.38)] border border-emerald-500/25 transition-all duration-300">
      {/* Ambient Lighting & Geometric Foil Mesh */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
      
      {/* Precision Geometric Micro-Grid */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:18px_18px]"
      />

      <div className="relative p-5 sm:p-6 flex flex-col justify-between">
        {/* Top Header: Brand Monogram + Chip + Tier Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* TJ Logo Monogram Crest */}
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E8A4E] to-[#0E512B] shadow-inner border border-white/25">
              <span className="text-lg font-black tracking-tighter text-white">TJ</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold tracking-[0.16em] text-white">TJ MEMBER</span>
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[9px] font-semibold tracking-widest text-emerald-200/60 uppercase">
                Tuenjai Panit Retail
              </p>
            </div>
          </div>

          {/* Right Header: Smart Card Chip & Tier Badge */}
          <div className="flex items-center gap-2">
            {/* Digital Card Chip Graphic */}
            <div className="hidden xs:flex h-6 w-8 rounded-md border border-amber-300/30 bg-gradient-to-br from-amber-200/20 to-transparent p-1 items-center justify-center">
              <div className="w-full h-full border border-amber-300/40 rounded-[2px]" />
            </div>

            {/* Tier Badge */}
            <div className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300/15 via-yellow-200/25 to-amber-400/15 px-3 py-1 border border-amber-300/35 backdrop-blur-md">
              <IconCrown className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-[11px] font-bold text-amber-200 tracking-wide uppercase">
                {tier.name}
              </span>
            </div>
          </div>
        </div>

        {/* Member Profile Details & Points */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* LINE Avatar or Monogram */}
            <div className="relative">
              {linePictureUrl ? (
                <img
                  src={linePictureUrl}
                  alt={member.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-emerald-400/60 shadow-md"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-900/90 ring-2 ring-white/20 text-white font-bold text-base">
                  {member.name.charAt(0) || 'M'}
                </div>
              )}
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-[#062013] flex items-center justify-center" />
            </div>

            {/* Member Name & Code */}
            <div>
              <h2 className="text-base font-bold text-white tracking-tight line-clamp-1">
                {member.name}
              </h2>
              {lineDisplayName && lineDisplayName !== member.name && (
                <p className="text-[11px] text-emerald-200/70 line-clamp-1">
                  LINE: {lineDisplayName}
                </p>
              )}
              
              {/* Member Code with Copy Button */}
              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="font-mono text-xs font-semibold text-emerald-100/90 tracking-wider">
                  {displayMemberCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  type="button"
                  title="คัดลอกรหัสสมาชิก"
                  className="inline-flex items-center justify-center rounded-md bg-white/10 p-1 hover:bg-white/20 transition text-emerald-200"
                >
                  {copied ? (
                    <IconCheck className="w-3 h-3 text-emerald-300" />
                  ) : (
                    <IconCopy className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Points Balance */}
          <div className="text-right pl-2">
            <span className="text-[10px] font-medium text-emerald-200/80 uppercase tracking-wider block">
              คะแนนสะสม
            </span>
            <div className="flex items-baseline justify-end gap-1">
              <span className="text-2xl font-black text-amber-300 tracking-tight">
                {member.currentPoints.toLocaleString()}
              </span>
              <span className="text-[11px] font-medium text-emerald-200/70">แต้ม</span>
            </div>
          </div>
        </div>

        {/* Barcode Presentation Plate (High Optical Contrast) */}
        <div className="mt-4 rounded-2xl bg-white p-3.5 sm:p-4 shadow-xl border border-white/90 flex flex-col items-center">
          {/* Segmented Switch: Barcode (เส้น) vs QR Code */}
          <div className="w-full flex items-center justify-between mb-2.5 pb-2 border-b border-gray-100">
            <div className="inline-flex rounded-xl bg-gray-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setCodeType('barcode')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold transition ${
                  codeType === 'barcode'
                    ? 'bg-[#062013] text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <IconBarcode className="w-3.5 h-3.5" />
                <span>บาร์โค้ดเส้น</span>
              </button>

              <button
                type="button"
                onClick={() => setCodeType('qr')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold transition ${
                  codeType === 'qr'
                    ? 'bg-[#062013] text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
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
              className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:text-emerald-950 transition"
              title="ขยายเต็มจอสำหรับแคชเชียร์"
            >
              <IconMaximize className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ขยายเต็มจอ</span>
            </button>
          </div>

          {/* Interactive Barcode / QR Target Area */}
          <div
            onClick={() => onExpandScanner(codeType)}
            className="group cursor-pointer w-full flex flex-col items-center justify-center py-1 transition-transform active:scale-[0.99]"
            role="button"
            tabIndex={0}
            aria-label="แตะเพื่อขยายสำหรับสแกนที่แคชเชียร์"
          >
            {codeType === 'barcode' ? (
              /* 1D Linear Barcode Display (บาร์โค้ดแบบเส้น) */
              <div className="w-full flex flex-col items-center justify-center px-2 py-1">
                <Barcode
                  value={rawMemberCode}
                  width={2.1}
                  height={54}
                  displayValue={false}
                  className="w-full h-14 max-w-[280px]"
                />
                {/* Spaced Monospace Member Code for Cashier Key-in */}
                <p className="font-mono text-sm sm:text-base font-extrabold tracking-[0.25em] text-[#062013] mt-2">
                  {displayMemberCode}
                </p>
              </div>
            ) : (
              /* 2D QR Code Matrix Display */
              <div className="flex flex-col items-center justify-center py-1">
                <div className="bg-white p-1 rounded-xl">
                  <QRCodeSVG
                    value={qrPayload}
                    size={140}
                    level="M"
                    includeMargin={false}
                    className="w-36 h-36"
                  />
                </div>
                <p className="font-mono text-xs sm:text-sm font-bold tracking-widest text-[#062013] mt-2">
                  {displayMemberCode}
                </p>
              </div>
            )}

            {/* Tap Hint */}
            <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-emerald-800 group-hover:text-emerald-950 transition">
              <span>แตะเพื่อขยายหน้าจอสำหรับการสแกนที่จุดชำระเงิน</span>
            </div>
          </div>

          {/* Bottom Security Pill */}
          <div className="mt-2.5 pt-2 border-t border-gray-100 w-full flex items-center justify-between text-[10px] text-gray-400">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>รหัสประจำตัวสมาชิก TJ Member</span>
            </span>
            <button
              onClick={onOpenSecurityModal}
              type="button"
              className="text-emerald-800 hover:text-emerald-950 font-semibold underline underline-offset-2 flex items-center gap-0.5"
            >
              <span>ความปลอดภัย</span>
              <IconInfo className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Card Footer Bar */}
        <div className="mt-3.5 flex items-center justify-between text-[11px] text-emerald-100/70 pt-1">
          <div className="flex items-center gap-1.5">
            <IconStar className="w-3.5 h-3.5 text-amber-300" />
            <span>สิทธิ์สมาชิกใช้ได้ทุกสาขา</span>
          </div>

          <div className="flex items-center gap-1.5 font-medium text-emerald-200">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            <span>สถานะ: {member.status === 'ACTIVE' ? 'พร้อมใช้งาน' : member.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
