import Link from 'next/link';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { IconCrown, IconPin, IconSparkle } from '@/components/ui/Icons';

interface LineAddFriendQrCardProps {
  variant?: 'footer' | 'showcase';
}

function MockLineQrSvg({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="Mock QR Code สำหรับสแกนแอดไลน์เพิ่มเพื่อน TJ Member"
      className={className}
    >
      <rect width="120" height="120" rx="10" fill="#FFFFFF" />
      {/* Top-Left Finder Pattern */}
      <rect x="8" y="8" width="28" height="28" rx="4" fill="#0C2918" />
      <rect x="13" y="13" width="18" height="18" rx="2" fill="#FFFFFF" />
      <rect x="17" y="17" width="10" height="10" rx="1.5" fill="#06C755" />

      {/* Top-Right Finder Pattern */}
      <rect x="84" y="8" width="28" height="28" rx="4" fill="#0C2918" />
      <rect x="89" y="13" width="18" height="18" rx="2" fill="#FFFFFF" />
      <rect x="93" y="17" width="10" height="10" rx="1.5" fill="#06C755" />

      {/* Bottom-Left Finder Pattern */}
      <rect x="8" y="84" width="28" height="28" rx="4" fill="#0C2918" />
      <rect x="13" y="89" width="18" height="18" rx="2" fill="#FFFFFF" />
      <rect x="17" y="93" width="10" height="10" rx="1.5" fill="#06C755" />

      {/* Mock QR Data Modules */}
      <g fill="#0C2918">
        {/* Top middle */}
        <rect x="44" y="8" width="6" height="6" rx="1" />
        <rect x="56" y="8" width="6" height="6" rx="1" />
        <rect x="68" y="8" width="6" height="6" rx="1" />
        <rect x="44" y="18" width="6" height="6" rx="1" />
        <rect x="52" y="18" width="10" height="6" rx="1" />
        <rect x="68" y="18" width="6" height="6" rx="1" />
        <rect x="48" y="28" width="6" height="6" rx="1" />
        <rect x="60" y="28" width="12" height="6" rx="1" />

        {/* Left middle */}
        <rect x="8" y="44" width="6" height="6" rx="1" />
        <rect x="18" y="44" width="10" height="6" rx="1" />
        <rect x="34" y="44" width="6" height="6" rx="1" />
        <rect x="8" y="54" width="12" height="6" rx="1" />
        <rect x="26" y="54" width="6" height="6" rx="1" />
        <rect x="12" y="64" width="6" height="12" rx="1" />
        <rect x="24" y="66" width="10" height="6" rx="1" />
        <rect x="8" y="74" width="6" height="4" rx="1" />

        {/* Right middle */}
        <rect x="84" y="44" width="6" height="10" rx="1" />
        <rect x="94" y="44" width="10" height="6" rx="1" />
        <rect x="106" y="44" width="6" height="6" rx="1" />
        <rect x="92" y="56" width="8" height="6" rx="1" />
        <rect x="104" y="56" width="8" height="12" rx="1" />
        <rect x="84" y="66" width="12" height="6" rx="1" />

        {/* Bottom middle & bottom right */}
        <rect x="44" y="84" width="6" height="12" rx="1" />
        <rect x="54" y="86" width="10" height="6" rx="1" />
        <rect x="68" y="84" width="6" height="8" rx="1" />
        <rect x="82" y="82" width="14" height="14" rx="3" fill="#0C2918" />
        <rect x="86" y="86" width="6" height="6" rx="1" fill="#FFFFFF" />
        <rect x="102" y="82" width="10" height="6" rx="1" />
        <rect x="106" y="92" width="6" height="10" rx="1" />
        <rect x="44" y="102" width="14" height="6" rx="1" />
        <rect x="64" y="100" width="8" height="10" rx="1" />
        <rect x="78" y="104" width="14" height="8" rx="1" />
        <rect x="98" y="104" width="14" height="8" rx="1" />
      </g>

      {/* Center LINE TJ Emblem */}
      <rect x="43" y="43" width="34" height="34" rx="9" fill="#06C755" stroke="#FFFFFF" strokeWidth="3" />
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontSize="14"
        fontWeight="900"
        fill="#FFFFFF"
      >
        TJ
      </text>
    </svg>
  );
}

export default function LineAddFriendQrCard({ variant = 'footer' }: LineAddFriendQrCardProps) {
  if (variant === 'showcase') {
    return (
      <div className="mt-6 rounded-2xl border border-white/18 bg-white/10 p-4 sm:p-5 backdrop-blur-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0 rounded-2xl bg-white p-2 shadow-lg ring-2 ring-[#06C755]/60">
            <MockLineQrSvg className="w-24 h-24 sm:w-28 sm:h-28" />
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#06C755] px-2 py-0.5 text-[9px] font-black text-white shadow-xs">
              MOCK QR
            </span>
          </div>

          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#06C755] px-2.5 py-0.5 text-[10px] font-black text-white">
              LINE OFFICIAL · TJ MEMBER
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
              สแกน QR Code เพื่อแอดไลน์เพิ่มเพื่อน TJ Member
            </h3>
            <p className="text-xs text-emerald-100/85 leading-relaxed">
              สะสมแต้มทุกใบเสร็จ 25฿ = 1 แต้ม รับคูปองส่วนลดและแจ้งเตือนโปรโมชั่นก่อนใคร (ตัวอย่าง Mock QR)
            </p>
          </div>
        </div>

        <a
          href={MINIAPP_ROUTES.ENTRY}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFF08A] hover:bg-[#FDE047] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#062E18] shadow-sm transition shrink-0 w-full sm:w-auto"
        >
          <IconCrown className="w-4 h-4" />
          <span>เปิด TJ Member ทันที</span>
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 via-[#04A148]/20 to-[#063B1F]/70 p-5 sm:p-6 shadow-[0_14px_34px_rgba(0,0,0,0.24)]">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Crisp Mock LINE Add Friend QR Box */}
        <div className="shrink-0 flex flex-col items-center">
          <div className="relative rounded-2xl bg-white p-2.5 shadow-lg ring-2 ring-[#06C755]/70">
            <MockLineQrSvg className="w-32 h-32" />
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#06C755] px-2.5 py-0.5 text-[10px] font-black text-white shadow-sm">
              LINE QR · MOCK
            </span>
          </div>
          <span className="mt-4 text-[11px] font-bold text-emerald-200/90">
            @tuenjai-member (ตัวอย่าง)
          </span>
        </div>

        {/* Right Copy & Actions */}
        <div className="flex-1 text-center sm:text-left space-y-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#06C755] px-2.5 py-0.5 text-[10px] font-black text-white">
              เพิ่มเพื่อน LINE · TJ MEMBER
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
              สแกนเพื่อแอดไลน์ เพิ่มเพื่อน TJ Member
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              สะสมคะแนน 25 บาท = 1 แต้ม แลกคูปองส่วนลด เช็กใบเสร็จดิจิทัล และรับของขวัญเดือนเกิดได้ทันที
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-emerald-100">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1">
              <IconSparkle className="w-3 h-3 text-[#FFF08A]" />
              <span>สมัครฟรี</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1">
              <IconSparkle className="w-3 h-3 text-[#FFF08A]" />
              <span>สแกนได้ทุกสาขา</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFF08A] hover:bg-[#FDE047] px-4 py-2 text-xs font-extrabold text-[#062E18] shadow-sm transition"
            >
              <IconCrown className="w-3.5 h-3.5" />
              <span>เข้าสู่ TJ Member</span>
            </a>
            <Link
              href={RETAIL_ROUTES.BRANCHES}
              className="inline-flex items-center justify-center gap-1 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-bold text-white transition"
            >
              <IconPin className="w-3.5 h-3.5 text-[#86EFAC]" />
              <span>ค้นหาสาขาใกล้ฉัน</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
