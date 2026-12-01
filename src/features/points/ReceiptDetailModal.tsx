'use client';

import { useEffect } from 'react';
import { PurchaseHistoryItem } from '@/data/memberCatalog';
import Barcode from '@/components/ui/Barcode';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import { IconArrowLeft, IconClose, IconCoins, IconPhone } from '@/components/ui/Icons';

interface ReceiptDetailModalProps {
  receipt: PurchaseHistoryItem | null;
  onClose: () => void;
  onBack?: () => void;
}

/** Crisp sawtooth paper receipt edge SVG (top or bottom) */
function ReceiptEdge({ position }: { position: 'top' | 'bottom' }) {
  const teeth = 24;
  const width = 360;
  const height = 10;
  const step = width / teeth;

  const points =
    position === 'top'
      ? [
          `0,${height}`,
          ...Array.from({ length: teeth }, (_, i) => {
            const midX = (i + 0.5) * step;
            const endX = (i + 1) * step;
            return `${midX},0 ${endX},${height}`;
          }),
          `${width},${height}`,
        ].join(' ')
      : [
          '0,0',
          ...Array.from({ length: teeth }, (_, i) => {
            const midX = (i + 0.5) * step;
            const endX = (i + 1) * step;
            return `${midX},${height} ${endX},0`;
          }),
          `${width},0`,
        ].join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-2.5 shrink-0"
    >
      <polygon points={points} fill="#FFFFFF" />
    </svg>
  );
}

/** Perforated side-cutout receipt divider */
function ReceiptDivider() {
  return (
    <div className="relative flex items-center my-4 -mx-5" aria-hidden="true">
      <span className="h-5 w-5 -ml-2.5 rounded-full bg-[#E8F1EC] shrink-0 shadow-[inset_-1px_0_2px_rgba(12,41,24,0.06)]" />
      <div className="flex-1 border-t-2 border-dashed border-[#04A148]/20 mx-2" />
      <span className="h-5 w-5 -mr-2.5 rounded-full bg-[#E8F1EC] shrink-0 shadow-[inset_1px_0_2px_rgba(12,41,24,0.06)]" />
    </div>
  );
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

  const formatBaht = (num: number) =>
    num.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`ใบเสร็จรับเงินเลขที่ ${receipt.id}`}
      className="fixed inset-0 z-50 h-dvh w-screen bg-[#E8F1EC] flex flex-col overscroll-none"
    >
      {/* Fixed Top Navigation Bar */}
      <header className="shrink-0 bg-white/95 backdrop-blur-md border-b border-[#04A148]/12 pt-[env(safe-area-inset-top)] shadow-[0_2px_10px_rgba(12,41,24,0.04)]">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="กลับรายการประวัติการซื้อ"
                className="shrink-0 rounded-full bg-[#EDF5F0] p-2 text-[#027A36] hover:bg-[#DCEEE3] active:scale-95 transition"
              >
                <IconArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-[#0C2918] leading-tight truncate">
                ใบเสร็จรับเงินอิเล็กทรอนิกส์
              </h2>
              <p className="text-[11px] font-mono font-semibold text-[#027A36] truncate">
                {receipt.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดรายละเอียดใบเสร็จ"
            className="shrink-0 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 active:scale-95 transition"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Scrollable Fullscreen Paper Receipt Canvas */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="max-w-md mx-auto px-4 py-5">
          <article className="drop-shadow-[0_12px_28px_rgba(12,41,24,0.12)]">
            {/* Top Sawtooth Paper Edge */}
            <ReceiptEdge position="top" />

            {/* Paper Receipt Body */}
            <div className="bg-white px-5 pt-4 pb-5">
              {/* Top Signature Emerald Strip */}
              <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-[#04A148] via-[#22C55E] to-[#E61E2A] mb-4" />

              {/* Store Identity Header */}
              <div className="flex flex-col items-center text-center">
                <TuenjaiLogo variant="icon" className="h-12 w-12 rounded-2xl shadow-sm mb-2.5" />
                <h3 className="text-[15px] font-extrabold text-[#0C2918] leading-snug">
                  บริษัท เตือนใจพาณิชย์กรุ๊ป จำกัด
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                  14/5 หมู่ที่ 8 ต.เวียงสระ อ.เวียงสระ จ.สุราษฎร์ธานี 84190
                </p>
                <p className="text-[11px] text-gray-500">
                  Tel. 077-300117 · TAX# 0845556001726 (VAT Included)
                </p>

                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] border border-[#04A148]/18 px-3 py-1 text-[11px] font-extrabold text-[#027A36]">
                  <span>ใบกำกับภาษีอย่างย่อ / ใบเสร็จรับเงิน</span>
                </div>

                {/* Bill Meta Row */}
                <div className="mt-3.5 w-full rounded-xl bg-[#F7FBF8] border border-[#04A148]/12 px-3 py-2.5 text-[11px] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-500">เลขที่ใบเสร็จ</span>
                    <span className="font-mono font-extrabold text-[#0C2918]">{receipt.id}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-500">สาขา / เครื่อง</span>
                    <span className="font-semibold text-[#143020] truncate">
                      {receipt.branch} · {receipt.posNo}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-500">วันที่ / เวลา</span>
                    <span className="font-semibold text-[#143020]">{receipt.date}</span>
                  </div>
                </div>
              </div>

              <ReceiptDivider />

              {/* Itemized Product List */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-extrabold text-gray-500 pb-2 border-b border-gray-100">
                  <span>รายการสินค้า ({receipt.items.length})</span>
                  <span>จำนวนเงิน (฿)</span>
                </div>

                <div className="divide-y divide-gray-100">
                  {receipt.items.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-2 min-w-0 flex-1">
                        <span className="mt-0.5 inline-flex h-5 min-w-5 px-1 shrink-0 items-center justify-center rounded-md bg-[#EDF5F0] text-[10px] font-extrabold text-[#027A36] tabular-nums">
                          {item.qty}
                        </span>
                        <div className="min-w-0">
                          <p className="font-bold text-[#0C2918] leading-snug">{item.name}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5 tabular-nums">
                            @{formatBaht(item.unitPrice)} ฿
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-extrabold text-[#0C2918] tabular-nums">
                        {formatBaht(item.totalPrice)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals Summary */}
                <div className="mt-2 pt-3 border-t border-dashed border-gray-200 space-y-1.5 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>มูลค่าสินค้า</span>
                    <span className="font-semibold tabular-nums">{formatBaht(receipt.subtotal)}</span>
                  </div>

                  {receipt.discount > 0 && (
                    <div className="flex justify-between text-[#C81622]">
                      <span>ส่วนลดสมาชิก / คูปอง</span>
                      <span className="font-bold tabular-nums">-{formatBaht(receipt.discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-600">
                    <span>มูลค่ารวม (หลังหักส่วนลด)</span>
                    <span className="font-semibold tabular-nums">{formatBaht(receipt.netTotal)}</span>
                  </div>

                  <div className="pt-2.5 mt-2 border-t border-gray-200 flex items-baseline justify-between">
                    <span className="text-sm font-extrabold text-[#0C2918]">
                      มูลค่าสุทธิ (รวมภาษี)
                    </span>
                    <span className="text-xl font-black text-[#027A36] tabular-nums">
                      {formatBaht(receipt.netTotal)} <span className="text-xs font-bold">บาท</span>
                    </span>
                  </div>
                </div>
              </div>

              <ReceiptDivider />

              {/* Payment Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">ชำระโดย</span>
                  <span className="font-extrabold text-[#0C2918]">{receipt.paymentMethod}</span>
                </div>

                {typeof receipt.cashReceived === 'number' && (
                  <div className="flex items-center justify-between text-gray-600">
                    <span>รับเงินสด</span>
                    <span className="font-semibold tabular-nums">
                      {formatBaht(receipt.cashReceived)} บาท
                    </span>
                  </div>
                )}

                {typeof receipt.changeAmount === 'number' && (
                  <div className="flex items-center justify-between text-gray-600">
                    <span>เงินทอน</span>
                    <span className="font-semibold tabular-nums">
                      {formatBaht(receipt.changeAmount)} บาท
                    </span>
                  </div>
                )}
              </div>

              {/* 4-Column Member Points Summary (Inspired by Real Tuenjai Slip) */}
              <div className="mt-4 rounded-2xl bg-[#F4FBF6] border border-[#04A148]/18 p-3.5">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0C2918]">
                    <IconCoins className="w-4 h-4 text-[#027A36]" />
                    <span>สรุปคะแนนสะสมสมาชิก</span>
                  </div>
                  <span className="rounded-full bg-[#027A36] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    {receipt.pointsEarned}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <div className="rounded-xl bg-white border border-[#04A148]/10 py-2 px-1">
                    <p className="text-[10px] font-semibold text-gray-500">ยกมา</p>
                    <p className="text-xs font-extrabold text-[#0C2918] tabular-nums mt-0.5">
                      {receipt.pointsBefore.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#04A148]/20 py-2 px-1">
                    <p className="text-[10px] font-semibold text-[#027A36]">ได้รับ</p>
                    <p className="text-xs font-extrabold text-[#027A36] tabular-nums mt-0.5">
                      +{receipt.pointsEarnedNum.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#04A148]/10 py-2 px-1">
                    <p className="text-[10px] font-semibold text-gray-500">ใช้ไป</p>
                    <p className="text-xs font-extrabold text-[#0C2918] tabular-nums mt-0.5">
                      {receipt.pointsUsed.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#027A36] py-2 px-1 text-white">
                    <p className="text-[10px] font-semibold text-emerald-100">คงเหลือ</p>
                    <p className="text-xs font-black text-[#FFF08A] tabular-nums mt-0.5">
                      {receipt.pointsBalance.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Reference Barcode & Return Policy */}
              <div className="mt-4 pt-3.5 border-t border-dashed border-gray-200 flex flex-col items-center text-center">
                <Barcode
                  value={receipt.id.replace(/[^A-Za-z0-9-]/g, '')}
                  width={1.55}
                  height={40}
                  displayValue={false}
                  lineColor="#0B2214"
                  className="w-full h-10 max-w-[240px]"
                />
                <p className="mt-2 text-[11px] font-semibold text-gray-600">
                  *เปลี่ยน/คืนสินค้าได้ภายใน 7 วัน (โปรดแสดงใบเสร็จนี้)
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#027A36]">
                  <IconPhone className="w-3.5 h-3.5" />
                  <span>CALL CENTER : 094-410-6555</span>
                </p>
              </div>
            </div>

            {/* Bottom Sawtooth Paper Edge */}
            <ReceiptEdge position="bottom" />
          </article>
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <footer className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#04A148]/12 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(12,41,24,0.05)]">
        <div className="max-w-md mx-auto px-4 py-3">
          <button
            type="button"
            onClick={onBack || onClose}
            className="w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 text-sm font-bold text-white shadow-sm transition"
          >
            {onBack ? 'กลับไปยังประวัติการซื้อ' : 'ปิดใบเสร็จ'}
          </button>
        </div>
      </footer>
    </div>
  );
}
