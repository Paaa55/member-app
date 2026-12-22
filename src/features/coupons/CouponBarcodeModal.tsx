/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { CouponItem } from '@/data/memberCatalog';
import Barcode from '@/components/ui/Barcode';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import { IconCheck, IconClose, IconCopy, IconSun } from '@/components/ui/Icons';

interface CouponBarcodeModalProps {
  coupon: CouponItem | null;
  onClose: () => void;
}

export default function CouponBarcodeModal({ coupon, onClose }: CouponBarcodeModalProps) {
  const [copied, setCopied] = useState(false);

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

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`คูปอง ${coupon.title}`}
      className="fixed inset-0 z-50 h-dvh w-screen bg-[#F2F7F4] flex flex-col overscroll-none"
    >
      {/* Fixed Top Header */}
      <header className="shrink-0 bg-white/95 backdrop-blur-md border-b border-[#04A148]/12 pt-[env(safe-area-inset-top)] shadow-[0_2px_10px_rgba(12,41,24,0.04)]">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <TuenjaiLogo variant="icon" className="h-9 w-9 shrink-0 rounded-xl" />
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-[#0C2918] leading-tight truncate">
                คูปองส่วนลดเตือนใจ
              </h2>
              <p className="text-[11px] font-medium text-[#027A36] truncate">
                แสดงบาร์โค้ดนี้ให้พนักงานสแกนที่แคชเชียร์
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างคูปอง"
            className="shrink-0 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 active:scale-95 transition"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Scrollable Middle Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="max-w-md mx-auto px-4 py-4 space-y-3.5">
          {/* Crisp Coupon Artwork Card (only when image is uploaded) */}
          {coupon.image && (
            <div className="overflow-hidden rounded-[20px] tj-surface-shadow">
              <img
                src={coupon.image}
                alt={coupon.title}
                className="block w-full aspect-[640/240] object-cover"
              />
            </div>
          )}

          {/* Digital Coupon Barcode Pass Card */}
          <div className="relative rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/15 overflow-hidden">
            {/* Top summary */}
            <div className="px-5 pt-4 pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#C81622]">
                  {coupon.tag}
                </span>
                <span className="text-[11px] font-semibold text-[#027A36]">
                  ใช้ได้ถึง {coupon.exp}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-[#0C2918] mt-2 leading-snug">
                {coupon.title}
              </h3>
              <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{coupon.desc}</p>
            </div>

            {/* Ticket Perforation Divider */}
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="h-5 w-5 -ml-2.5 rounded-full bg-[#F2F7F4] border-r border-[#04A148]/15 shrink-0"
              />
              <div className="flex-1 border-t-2 border-dashed border-[#04A148]/20 mx-1" />
              <span
                aria-hidden="true"
                className="h-5 w-5 -mr-2.5 rounded-full bg-[#F2F7F4] border-l border-[#04A148]/15 shrink-0"
              />
            </div>

            {/* Scannable 1D Barcode Area */}
            <div className="px-5 pt-4 pb-5">
              <div className="rounded-2xl border border-[#04A148]/18 bg-[#FAFDFB] px-3 py-4 flex flex-col items-center">
                <Barcode
                  value={coupon.barcodeValue}
                  width={2.1}
                  height={78}
                  displayValue={false}
                  lineColor="#0B2214"
                  className="w-full h-20 max-w-[300px]"
                />
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="font-mono text-base font-extrabold tracking-[0.2em] text-[#0C2918]">
                    {coupon.code}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-label="คัดลอกรหัสคูปอง"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#E9F7EF] px-2 py-1 text-[11px] font-bold text-[#027A36] hover:bg-[#DAF2E4] active:scale-95 transition"
                  >
                    {copied ? (
                      <>
                        <IconCheck className="w-3 h-3" />
                        <span>คัดลอกแล้ว</span>
                      </>
                    ) : (
                      <>
                        <IconCopy className="w-3 h-3" />
                        <span>คัดลอก</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Brightness Hint */}
              <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2.5 border border-amber-200/70">
                <IconSun className="w-4 h-4 text-amber-600 shrink-0" />
                <p className="text-[11px] text-amber-950 font-medium leading-tight">
                  ปรับความสว่างหน้าจอให้สูงสุดเพื่อให้เครื่องสแกนบาร์โค้ดอ่านได้รวดเร็ว
                </p>
              </div>

              {/* Terms */}
              <div className="mt-4 pt-3.5 border-t border-gray-100">
                <p className="text-xs font-extrabold text-[#0C2918] mb-1.5">เงื่อนไขการใช้คูปอง</p>
                <ul className="space-y-1.5 text-[11px] text-gray-600 leading-relaxed">
                  {coupon.terms.map((term, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#04A148] font-bold">•</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <footer className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#04A148]/12 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(12,41,24,0.05)]">
        <div className="max-w-md mx-auto px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 text-sm font-bold text-white shadow-sm transition"
          >
            ปิดหน้าต่างคูปอง
          </button>
        </div>
      </footer>
    </div>
  );
}
