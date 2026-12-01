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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [coupon, onClose]);

  if (!coupon) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`คูปอง ${coupon.title}`}
      className="fixed inset-0 z-50 bg-[#061A0E]/95 backdrop-blur-md flex flex-col justify-between overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-2 flex items-center justify-between text-white">
        <div>
          <p className="text-sm font-extrabold">คูปองส่วนลดเตือนใจ</p>
          <p className="text-[11px] text-emerald-200/90">แสดงหน้าจอนี้ให้พนักงานสแกนที่แคชเชียร์</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างคูปอง"
          className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25 transition"
        >
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      {/* Main Fullscreen Coupon Image + Barcode */}
      <div className="w-full max-w-md mx-auto px-4 py-3 flex-1 flex flex-col justify-center gap-4">
        {/* Full-width Coupon Artwork */}
        <div className="overflow-hidden rounded-[24px] shadow-[0_16px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/20 bg-white">
          <img
            src={coupon.image}
            alt={coupon.title}
            className="block w-full aspect-[640/240] object-cover"
          />
        </div>

        {/* High-Contrast Scannable Barcode Plate */}
        <div className="rounded-[24px] bg-white p-5 shadow-2xl text-center">
          <p className="text-xs font-extrabold text-[#0C2918]">{coupon.title}</p>
          <p className="text-[11px] text-gray-500 mt-0.5">ใช้ได้ถึง {coupon.exp}</p>

          <div className="mt-4 rounded-2xl border-2 border-[#04A148]/20 bg-white px-3 py-4 flex flex-col items-center">
            <Barcode
              value={coupon.barcodeValue}
              width={2.1}
              height={78}
              displayValue={false}
              lineColor="#0B2214"
              className="w-full h-20 max-w-[300px]"
            />
            <p className="font-mono text-base font-extrabold tracking-[0.22em] text-[#0C2918] mt-2.5">
              {coupon.code}
            </p>
          </div>

          <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-left border border-amber-200/70">
            <IconSun className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-[11px] text-amber-950 font-medium leading-tight">
              กรุณาเพิ่มความสว่างหน้าจอเพื่อให้เครื่องสแกนบาร์โค้ดอ่านได้ชัดเจน
            </p>
          </div>

          <ul className="mt-3.5 text-left space-y-1 text-[11px] text-gray-500 border-t border-gray-100 pt-3">
            {coupon.terms.map((term, i) => (
              <li key={i}>• {term}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Close Action */}
      <div className="w-full max-w-md mx-auto px-4 pb-5 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-2xl bg-[#04A148] hover:bg-[#027A36] active:scale-[0.98] py-3.5 text-sm font-bold text-white shadow-lg transition"
        >
          ปิดหน้าต่างคูปอง
        </button>
      </div>
    </div>
  );
}
