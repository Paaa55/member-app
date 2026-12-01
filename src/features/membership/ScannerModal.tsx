/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect } from 'react';
import { Member } from '@/types/member';
import {
  formatDisplayPhone,
  formatMemberCode,
  getMemberBarcodePhone,
  getMemberTier,
} from '@/lib/formatters';
import Barcode from '@/components/ui/Barcode';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import { IconClose, IconCrown, IconSun } from '@/components/ui/Icons';

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: Member;
  linePictureUrl?: string;
}

export default function ScannerModal({
  isOpen,
  onClose,
  member,
  linePictureUrl,
}: ScannerModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tier = getMemberTier(member.currentPoints);
  const barcodePhone = getMemberBarcodePhone(member.phone);
  const barcodeValue = barcodePhone || member.memberCode || member.id.slice(0, 8).toUpperCase();
  const barcodeDisplayLabel = barcodePhone
    ? formatDisplayPhone(barcodePhone)
    : formatMemberCode(member.memberCode, member.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="บาร์โค้ดบัตรสมาชิก เตือนใจ Member"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A0E]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-[24px] bg-white p-6 shadow-2xl text-center flex flex-col items-center border border-white/80"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="ปิดหน้าต่างสแกน"
          className="absolute right-4 top-4 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition"
        >
          <IconClose className="w-5 h-5" />
        </button>

        {/* Square Brand Icon + Label */}
        <div className="flex items-center gap-2 mb-2.5">
          <TuenjaiLogo variant="icon" className="h-8 w-8 rounded-lg" />
          <span className="text-xs font-extrabold tracking-wide text-[#027A36]">
            บาร์โค้ดสมาชิกเตือนใจ
          </span>
        </div>

        {/* Member Profile + Tier */}
        <div className="flex items-center gap-2.5 my-1.5">
          {linePictureUrl ? (
            <img
              src={linePictureUrl}
              alt={member.name}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#04A148]"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#04A148] text-white font-bold text-sm">
              {member.name.charAt(0) || 'ต'}
            </div>
          )}
          <div className="text-left">
            <h3 className="text-sm font-bold text-[#0C2918] line-clamp-1">{member.name}</h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#027A36]">
              <IconCrown className="w-3 h-3 text-amber-500" />
              <span>{tier.name}</span>
              <span className="text-gray-300">·</span>
              <span>{member.currentPoints.toLocaleString()} แต้ม</span>
            </span>
          </div>
        </div>

        {/* Large 1D Phone Barcode Target */}
        <div className="my-3 w-full rounded-2xl border-2 border-[#04A148]/25 bg-white px-4 py-6 shadow-sm flex flex-col items-center">
          <Barcode
            value={barcodeValue}
            width={2.5}
            height={88}
            displayValue={false}
            lineColor="#0B2214"
            className="w-full h-22 max-w-[310px]"
          />
          <div className="mt-3.5 text-center">
            <p className="text-[11px] text-gray-500 font-medium">
              {barcodePhone ? 'เบอร์โทรสมาชิกสำหรับแคชเชียร์' : 'รหัสสมาชิกสำหรับแคชเชียร์'}
            </p>
            <p className="font-mono text-xl font-extrabold tracking-[0.22em] text-[#0C2918] mt-0.5">
              {barcodeDisplayLabel}
            </p>
          </div>
        </div>

        {/* Brightness Tip */}
        <div className="mt-1 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-left text-amber-900 w-full border border-amber-200/70">
          <IconSun className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-[11px] leading-tight text-amber-950 font-medium">
            แนะนำให้ปรับความสว่างหน้าจอให้อยู่ในระดับสูงสุด เพื่อให้เครื่องสแกนบาร์โค้ดอ่านได้รวดเร็ว
          </p>
        </div>

        <button
          onClick={onClose}
          type="button"
          className="mt-4 w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 text-sm font-bold text-white transition shadow-md"
        >
          เสร็จสิ้น
        </button>
      </div>
    </div>
  );
}
