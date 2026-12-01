'use client';

import { useEffect } from 'react';
import { PurchaseHistoryItem } from '@/data/memberCatalog';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import { IconArrowLeft, IconClose, IconCoins } from '@/components/ui/Icons';

interface ReceiptDetailModalProps {
  receipt: PurchaseHistoryItem | null;
  onClose: () => void;
  onBack?: () => void;
}

export default function ReceiptDetailModal({
  receipt,
  onClose,
  onBack,
}: ReceiptDetailModalProps) {
  useEffect(() => {
    if (!receipt) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onBack) onBack();
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [receipt, onClose, onBack]);

  if (!receipt) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`รายละเอียดใบเสร็จ ${receipt.id}`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/75 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Top Header */}
        <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-2">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="กลับรายการประวัติการซื้อ"
                className="rounded-full bg-[#EDF5F0] p-1.5 text-[#027A36] hover:bg-[#DCEEE3] transition"
              >
                <IconArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h3 className="text-sm font-extrabold text-[#0C2918]">
              รายละเอียดใบเสร็จ
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดรายละเอียดใบเสร็จ"
            className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Middle Receipt Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
          <div className="rounded-[20px] border border-[#04A148]/18 bg-[#FAFCFB] p-4">
            {/* Store Header */}
            <div className="flex flex-col items-center text-center pb-3.5 border-b border-dashed border-gray-300">
              <TuenjaiLogo variant="icon" className="h-11 w-11 rounded-xl mb-2" />
              <p className="text-sm font-extrabold text-[#0C2918]">เตือนใจพาณิชย์</p>
              <p className="text-xs font-semibold text-[#027A36] mt-0.5">{receipt.branch}</p>
              <p className="text-[11px] text-gray-500 mt-1">{receipt.date}</p>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-3 py-0.5 text-[11px] font-mono font-bold text-[#143020]">
                <span>เลขที่: {receipt.id}</span>
              </div>
            </div>

            {/* Itemized List */}
            <div className="py-3.5 border-b border-dashed border-gray-300 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-500">
                <span>รายการสินค้า ({receipt.items.length})</span>
                <span>จำนวนเงิน</span>
              </div>

              {receipt.items.map((item, idx) => (
                <div key={idx} className="flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#0C2918] leading-snug">{item.name}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5 tabular-nums">
                      {item.qty} x {item.unitPrice.toLocaleString('th-TH', { minimumFractionDigits: 2 })} ฿
                    </p>
                  </div>
                  <span className="shrink-0 font-bold text-[#0C2918] tabular-nums">
                    {item.totalPrice.toLocaleString('th-TH', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals Breakdown */}
            <div className="pt-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>ยอดรวมสินค้า</span>
                <span className="font-semibold tabular-nums">
                  {receipt.subtotal.toLocaleString('th-TH', { minimumFractionDigits: 2 })} บาท
                </span>
              </div>

              {receipt.discount > 0 && (
                <div className="flex justify-between text-[#C81622]">
                  <span>ส่วนลดสมาชิก / คูปอง</span>
                  <span className="font-bold tabular-nums">
                    -{receipt.discount.toLocaleString('th-TH', { minimumFractionDigits: 2 })} บาท
                  </span>
                </div>
              )}

              <div className="pt-2 mt-1 border-t border-gray-200 flex items-baseline justify-between">
                <span className="text-sm font-extrabold text-[#0C2918]">ยอดสุทธิ</span>
                <span className="text-lg font-black text-[#027A36] tabular-nums">
                  {receipt.netTotal.toLocaleString('th-TH', { minimumFractionDigits: 2 })} บาท
                </span>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-gray-500">
                <span>ชำระโดย: <strong className="text-[#143020]">{receipt.paymentMethod}</strong></span>
                <span>{receipt.cashier}</span>
              </div>
            </div>

            {/* Points Earned Pill */}
            <div className="mt-3.5 rounded-xl bg-[#E9F7EF] border border-[#04A148]/20 px-3.5 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C2918]">
                <IconCoins className="w-4 h-4 text-[#027A36]" />
                <span>คะแนนสะสมที่ได้รับจากบิลนี้</span>
              </div>
              <span className="text-sm font-black text-[#027A36]">{receipt.pointsEarned}</span>
            </div>
          </div>
        </div>

        {/* Fixed Bottom Footer */}
        <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white">
          <button
            type="button"
            onClick={onBack || onClose}
            className="w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3 text-sm font-bold text-white transition"
          >
            {onBack ? 'กลับไปยังประวัติการซื้อ' : 'ปิดใบเสร็จ'}
          </button>
        </div>
      </div>
    </div>
  );
}
