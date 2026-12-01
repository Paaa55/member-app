/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, type CSSProperties } from 'react';
import { BIRTHDAY_COUPON } from '../data/memberCatalog';
import TuenjaiCardBackground from './TuenjaiCardBackground';
import { IconChevronRight, IconClose, IconGift, IconSparkle } from './Icons';

interface BirthdayBannerProps {
  memberName: string;
  isBirthdayToday: boolean;
  onOpenCelebration: () => void;
}

/**
 * Option 3: Non-blocking Birthday / Birth-Month Banner on the Home screen.
 * Lets members scan their barcode immediately and tap to claim their birthday gift anytime.
 */
export function BirthdayBanner({
  memberName,
  isBirthdayToday,
  onOpenCelebration,
}: BirthdayBannerProps) {
  return (
    <section aria-label="สิทธิพิเศษวันเกิด" className="w-full mt-3.5">
      <button
        type="button"
        onClick={onOpenCelebration}
        className="w-full text-left rounded-[20px] bg-gradient-to-r from-[#FFFBEB] via-[#FFF6E5] to-[#ECFDF5] border border-amber-300/60 p-3.5 tj-surface-shadow flex items-center gap-3 hover:border-amber-400 active:scale-[0.99] transition"
      >
        {/* Festive Gift Icon Tile matching Home Sub-Menu style */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF3B47] via-[#E61E2A] to-[#F59E0B] text-white shadow-[0_6px_14px_rgba(230,30,42,0.28)]">
          <IconGift className="w-6 h-6" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-2 py-0.5 text-[10px] font-extrabold text-[#C81622]">
              <IconSparkle className="w-2.5 h-2.5 text-amber-500" />
              <span>{isBirthdayToday ? 'สุขสันต์วันเกิด!' : 'สุขสันต์เดือนเกิด!'}</span>
            </span>
          </div>
          <p className="text-xs font-extrabold text-[#0C2918] mt-1 truncate">
            ของขวัญพิเศษสำหรับคุณ {memberName}
          </p>
          <p className="text-[11px] font-medium text-[#7C2D12] mt-0.5 truncate">
            รับส่วนลด 100฿ + ฟรีกาแฟ 1 แก้ว แตะเพื่อรับสิทธิ์
          </p>
        </div>

        <div className="shrink-0 inline-flex items-center gap-0.5 rounded-full bg-[#027A36] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs">
          <span>เปิดดู</span>
          <IconChevronRight className="w-3.5 h-3.5" />
        </div>
      </button>
    </section>
  );
}

interface HappyBirthdayModalProps {
  isOpen: boolean;
  memberName: string;
  linePictureUrl?: string;
  isBirthdayToday: boolean;
  onClose: () => void;
  onClaimGift: () => void;
}

const CONFETTI_PIECES = [
  { left: '7%', color: '#FFE066', delay: '0s', duration: '4.4s', size: 'h-2.5 w-1.5' },
  { left: '16%', color: '#E61E2A', delay: '0.7s', duration: '4.8s', size: 'h-2 w-2 rounded-full' },
  { left: '28%', color: '#34D399', delay: '1.3s', duration: '4.2s', size: 'h-3 w-1.5' },
  { left: '40%', color: '#FFFFFF', delay: '0.4s', duration: '5.0s', size: 'h-2 w-2 rounded-full' },
  { left: '53%', color: '#F59E0B', delay: '1.8s', duration: '4.5s', size: 'h-2.5 w-1.5' },
  { left: '66%', color: '#E61E2A', delay: '0.9s', duration: '4.7s', size: 'h-2.5 w-1.5' },
  { left: '78%', color: '#FFE066', delay: '1.5s', duration: '4.1s', size: 'h-2 w-2 rounded-full' },
  { left: '89%', color: '#4ADE80', delay: '0.2s', duration: '4.9s', size: 'h-3 w-1.5' },
];

/**
 * Option 1: Fullscreen Celebration Pop-up + Soft Confetti.
 * Includes fixed close button and instant "ไว้ทีหลัง" dismiss so it never blocks checkout.
 */
export function HappyBirthdayModal({
  isOpen,
  memberName,
  linePictureUrl,
  isBirthdayToday,
  onClose,
  onClaimGift,
}: HappyBirthdayModalProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="สุขสันต์วันเกิดจากเตือนใจ Member"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A0E]/80 p-4 backdrop-blur-sm overscroll-none overflow-hidden"
      onClick={onClose}
    >
      {/* Soft Non-Blocking Confetti Layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {CONFETTI_PIECES.map((piece, idx) => (
          <span
            key={idx}
            className={`absolute top-0 rounded-xs tj-confetti ${piece.size}`}
            style={
              {
                left: piece.left,
                backgroundColor: piece.color,
                '--fall-delay': piece.delay,
                '--fall-duration': piece.duration,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Main Celebration Card */}
      <div
        className="relative w-full max-w-sm rounded-[26px] bg-white shadow-2xl overflow-hidden max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Festive Emerald Hero */}
        <div className="relative shrink-0 px-6 pt-7 pb-6 text-center text-white overflow-hidden">
          <TuenjaiCardBackground />

          {/* Quick Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างอวยพรวันเกิด"
            className="absolute right-3.5 top-3.5 z-10 rounded-full bg-black/25 p-2 text-white backdrop-blur-sm hover:bg-black/40 active:scale-95 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>

          <div className="relative flex flex-col items-center">
            {/* Avatar + Golden Crown/Cake Accent */}
            <div className="relative mb-3">
              {linePictureUrl ? (
                <img
                  src={linePictureUrl}
                  alt={memberName}
                  className="h-18 w-18 rounded-full object-cover ring-4 ring-[#FFF08A] shadow-lg"
                />
              ) : (
                <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[#025625] text-white font-extrabold text-2xl ring-4 ring-[#FFF08A] shadow-lg">
                  {memberName.charAt(0) || 'ต'}
                </div>
              )}
              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#E61E2A] text-white ring-2 ring-white shadow-md">
                <IconGift className="w-3.5 h-3.5" />
              </span>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF08A] px-3 py-0.5 text-[11px] font-black tracking-wider text-[#7C2D12] shadow-xs">
              <IconSparkle className="w-3 h-3 text-[#C81622]" />
              <span>{isBirthdayToday ? 'HAPPY BIRTHDAY' : 'HAPPY BIRTH MONTH'}</span>
            </span>

            <h2 className="mt-2.5 text-xl font-extrabold text-white tracking-tight leading-snug">
              สุขสันต์วันเกิด
              <span className="block text-[#FFF08A] mt-0.5 truncate max-w-[270px]">
                คุณ{memberName}
              </span>
            </h2>

            <p className="mt-2 text-xs text-emerald-50/95 leading-relaxed max-w-[260px]">
              ขอให้มีความสุข สุขภาพแข็งแรง และมีรอยยิ้มตลอดทั้งปีนะครับ จากครอบครัวเตือนใจพาณิชย์
            </p>
          </div>
        </div>

        {/* Scrollable Gift Preview */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4 pb-2">
          <p className="text-[11px] font-extrabold text-[#027A36] text-center mb-2">
            ของขวัญวันเกิดสำหรับคุณ
          </p>
          <button
            type="button"
            onClick={onClaimGift}
            className="block w-full overflow-hidden rounded-[18px] tj-surface-shadow border border-amber-200/80 active:scale-[0.985] transition"
          >
            <img
              src={BIRTHDAY_COUPON.image}
              alt={BIRTHDAY_COUPON.title}
              className="block w-full aspect-[640/240] object-cover"
            />
          </button>
          <p className="mt-2 text-[11px] text-gray-500 text-center">
            ใช้สิทธิ์ได้ตลอดเดือนเกิด ที่เตือนใจทุกสาขา
          </p>
        </div>

        {/* Fixed Bottom Actions */}
        <div className="shrink-0 px-5 pt-2.5 pb-5 space-y-2 bg-white">
          <button
            type="button"
            onClick={onClaimGift}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,122,54,0.28)] transition"
          >
            <IconGift className="w-4 h-4" />
            <span>รับคูปองของขวัญวันเกิด</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl py-2 text-xs font-bold text-gray-500 hover:text-[#0C2918] transition"
          >
            ไว้ทีหลัง
          </button>
        </div>
      </div>
    </div>
  );
}
