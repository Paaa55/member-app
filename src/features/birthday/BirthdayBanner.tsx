'use client';

import { IconChevronRight, IconGift, IconSparkle } from '@/components/ui/Icons';

interface BirthdayBannerProps {
  memberName: string;
  isBirthdayToday: boolean;
  onOpenCelebration: () => void;
}

export default function BirthdayBanner({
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
