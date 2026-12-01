/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect } from 'react';
import { CouponItem } from '../data/memberCatalog';
import Barcode from './Barcode';
import { IconClose, IconSun } from './Icons';

interface CouponBarcodeModalProps {
  coupon: CouponItem | null;
  onClose: () => void;
}

export default function CouponBarcodeModal({ coupon, onClose }: CouponBarcodeModalProps) {
  useEffect(() => {
    if (!coupon) return;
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
  }, [coupon, onClose]);

  if (!coupon) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`คูปอง ${coupon.title}`}
      className="fixed inset-0 z-50 h-dvh w-screen bg-[#061A0E] flex flex-col overflow-y-auto overscroll-none"
    >
      {/* Edge-to-Edge Fullscreen Coupon Image flush at top (Zero white gap) */}
      <div className="relative w-full max-w-md mx-auto shrink-0 bg-[#061A0E]">
        <img
          src={coupon.image}
          alt={coupon.title}
          className="block w-full aspect-[640/240] object-cover"
        />

        {/* Floating Close Button overlaid cleanly on top-right */}
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างคูปอง"
          className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-10 rounded-full bg-black/55 p-2 text-white backdrop-blur-md hover:bg-black/75 active:scale-95 transition shadow-md"
        >
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      {/* Seamless White Barcode Sheet Filling Remaining Viewport */}
      <div className="w-full max-w-md mx-auto flex-1 bg-white rounded-t-[24px] -mt-3 relative z-10 px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
        <div>
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E9F7EF] px-3 py-0.5 text-[11px] font-bold text-[#027A36]">
              แสดงหน้าจอนี้ให้พนักงานสแกนที่แคชเชียร์
            </span>
            <h2 className="text-base font-extrabold text-[#0C2918] mt-2">{coupon.title}</h2>
            <p className="text-xs text-gray-500 mt-0.5">ใช้ได้ถึง {coupon.exp}</p>
          </div>

          {/* High-Contrast Scannable 1D Barcode */}
          <div className="mt-4 rounded-[20px] border-2 border-[#04A148]/22 bg-white px-4 py-5 flex flex-col items-center">
            <Barcode
              value={coupon.barcodeValue}
              width={2.15}
              height={84}
              displayValue={false}
              lineColor="#0B2214"
              className="w-full h-22 max-w-[310px]"
            />
            <p className="font-mono text-base font-extrabold tracking-[0.22em] text-[#0C2918] mt-2.5">
              {coupon.code}
            </p>
          </div>

          <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-left border border-amber-200/70">
            <IconSun className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-[11px] text-amber-950 font-medium leading-tight">
              กรุณาเพิ่มความสว่างหน้าจอเพื่อให้เครื่องสแกนบาร์โค้ดอ่านได้ชัดเจน
            </p>
          </div>

          <ul className="mt-4 text-left space-y-1.5 text-xs text-gray-600 border-t border-gray-100 pt-3.5">
            {coupon.terms.map((term, i) => (
              <li key={i}>• {term}</li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 text-sm font-bold text-white shadow-md transition"
        >
          ปิดหน้าต่างคูปอง
        </button>
      </div>
    </div>
  );
}
