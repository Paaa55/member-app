/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { IconAlertTriangle } from './Icons';
import TuenjaiLogo from './TuenjaiLogo';

interface StateProps {
  onRetry?: () => void;
  message?: string;
}

/**
 * Soft, calm single-stage animated loading screen.
 * Runs smoothly without layout jumps across LIFF init and member fetch.
 */
export function LoadingView({ statusText = 'กำลังเตรียมบัตรสมาชิกเตือนใจ' }: { statusText?: string }) {
  return (
    <main className="min-h-dvh tj-page-bg text-[#112418] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="w-full max-w-xs flex flex-col items-center text-center">
        {/* Soft Animated Brand Emblem Stage */}
        <div className="relative flex h-34 w-34 items-center justify-center">
          {/* Single gentle breathing ripple */}
          <span
            aria-hidden="true"
            className="absolute h-24 w-24 rounded-full border border-[#04A148]/30 bg-[#04A148]/6 tj-anim-ripple"
          />

          {/* Soft slow rotating halo ring */}
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="absolute h-30 w-30 tj-anim-orbit"
          >
            <defs>
              <linearGradient id="tjLoadHaloSoft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#04A148" stopOpacity="0.85" />
                <stop offset="65%" stopColor="#34D399" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="51"
              fill="none"
              stroke="url(#tjLoadHaloSoft)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="96 230"
            />
          </svg>

          {/* Center Gently Floating Tuenjai Emblem */}
          <div className="relative z-10 tj-anim-bob">
            <TuenjaiLogo
              variant="icon"
              priority
              className="h-20 w-20 aspect-square rounded-[22px] shadow-[0_10px_24px_rgba(4,161,72,0.24)] ring-4 ring-white"
            />
          </div>
        </div>

        {/* Brand Title */}
        <h1 className="mt-2.5 text-base font-extrabold text-[#0C2918] tracking-tight">
          เตือนใจ Member
        </h1>
        <p className="text-[11px] font-medium text-[#027A36]/90 mt-0.5">
          ครบดี ถูกดี คู่ชุมชน
        </p>

        {/* Soft Status Pill with Subtle 3-Dot Wave */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 border border-[#04A148]/12 tj-surface-shadow">
          <span className="text-xs font-semibold text-[#1E402C]">{statusText}</span>
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148]/80 tj-anim-dot-1" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148]/80 tj-anim-dot-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148]/80 tj-anim-dot-3" />
          </span>
        </div>
      </div>
    </main>
  );
}

/** Alias kept for backwards compatibility; uses the exact same unified view */
export function CheckingView() {
  return <LoadingView statusText="กำลังโหลดข้อมูลสมาชิก..." />;
}

export function LoginPromptView({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="min-h-screen tj-page-bg flex items-center justify-center p-5">
      <div className="w-full max-w-md overflow-hidden bg-white rounded-[28px] tj-surface-shadow border border-[#04A148]/15 text-center">
        <div className="relative tj-card-gradient px-6 pt-8 pb-7 text-white overflow-hidden">
          <div className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-white/30 via-[#E61E2A]/90 to-amber-300/75" />
          <div className="pointer-events-none absolute inset-0 opacity-15 tj-card-mesh" />
          <div className="relative flex flex-col items-center">
            <TuenjaiLogo variant="hero" priority className="shadow-none ring-white/30" />
            <p className="text-xs font-semibold text-white/95 mt-3 tracking-wide">
              บัตรสมาชิกดิจิทัล · ครบดี ถูกดี คู่ชุมชน
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <h1 className="text-xl font-extrabold text-[#0C2918]">
            ยินดีต้อนรับสู่ เตือนใจ Member
          </h1>
          <p className="text-xs text-gray-600 mt-2 mb-6 leading-relaxed">
            เข้าสู่ระบบด้วย LINE เพื่อเปิดใช้งานบัตรสมาชิกดิจิทัล สะสมคะแนน และรับสิทธิพิเศษทุกสาขา
          </p>

          <button
            onClick={onLogin}
            type="button"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 shadow-[0_8px_20px_rgba(6,199,85,0.28)] transition"
          >
            <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
            </svg>
            <span>เข้าสู่ระบบด้วย LINE</span>
          </button>

          <Link
            href="/welcome"
            className="inline-block mt-4 text-xs font-bold text-[#027A36] hover:text-[#025625] hover:underline underline-offset-2"
          >
            กลับหน้าต้อนรับ / สมัครด้วยวิธีอื่น
          </Link>
        </div>
      </div>
    </main>
  );
}

export function RegistrationRequiredView({
  displayName,
  pictureUrl,
}: {
  displayName?: string;
  pictureUrl?: string;
}) {
  return (
    <main className="min-h-screen tj-page-bg flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-[28px] p-7 tj-surface-shadow border border-[#04A148]/15 text-center">
        <div className="flex justify-center mb-4">
          <TuenjaiLogo variant="header" />
        </div>

        <div className="relative inline-block mb-3">
          {pictureUrl ? (
            <img
              src={pictureUrl}
              alt="LINE Profile"
              className="h-16 w-16 rounded-full object-cover ring-4 ring-[#04A148]/20 mx-auto"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#04A148] text-white font-bold text-xl mx-auto">
              {displayName?.charAt(0) || 'ต'}
            </div>
          )}
        </div>

        <h2 className="text-lg font-extrabold text-[#0C2918]">
          ยินดีต้อนรับคุณ {displayName || 'ผู้ใช้งาน LINE'}
        </h2>
        <p className="text-xs text-gray-600 mt-2 mb-6 leading-relaxed">
          บัญชี LINE ของคุณยังไม่ได้ผูกกับบัตรสมาชิก เตือนใจ Member<br />
          กรุณาลงทะเบียนเพื่อรับบัตรสมาชิกดิจิทัลและสิทธิพิเศษทันที
        </p>

        <div className="space-y-2.5">
          <Link
            href="/register/line"
            className="block w-full rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.25)] transition"
          >
            ดำเนินการสมัครสมาชิกด้วย LINE
          </Link>

          <Link
            href="/welcome"
            className="block w-full rounded-2xl border border-[#04A148]/25 text-[#027A36] font-bold py-3 text-xs hover:bg-[#E9F7EF] transition"
          >
            เลือกวิธีสมัครอื่น
          </Link>
        </div>
      </div>
    </main>
  );
}

export function ApiErrorView({ message, onRetry }: StateProps) {
  return (
    <main className="min-h-screen tj-page-bg flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-[28px] p-7 tj-surface-shadow border border-[#04A148]/12 text-center">
        <div className="flex justify-center mb-4">
          <TuenjaiLogo variant="header" />
        </div>

        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#C81622] border border-[#E61E2A]/15 mb-3">
          <IconAlertTriangle className="w-6 h-6" />
        </div>

        <h2 className="text-base font-extrabold text-[#0C2918]">
          ไม่สามารถโหลดข้อมูลบัตรได้
        </h2>
        <p className="text-xs text-[#C81622] mt-2 mb-6 leading-relaxed">
          {message || 'เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง'}
        </p>

        {onRetry && (
          <button
            onClick={onRetry}
            type="button"
            className="w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-md transition"
          >
            ลองใหม่อีกครั้ง (Retry)
          </button>
        )}
      </div>
    </main>
  );
}
