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
 * Single unified Lottie-style animated loading screen.
 * Runs smoothly without layout jumps across LIFF init and member fetch.
 */
export function LoadingView({ statusText = 'กำลังเตรียมบัตรสมาชิกเตือนใจ...' }: { statusText?: string }) {
  return (
    <main className="min-h-dvh tj-page-bg text-[#112418] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="w-full max-w-xs flex flex-col items-center text-center">
        {/* Lottie-style Animated Brand Stage */}
        <div className="relative flex h-40 w-40 items-center justify-center">
          {/* Expanding concentric emerald ripples */}
          <span
            aria-hidden="true"
            className="absolute h-28 w-28 rounded-full border-2 border-[#04A148]/35 bg-[#04A148]/8 tj-anim-ripple"
          />
          <span
            aria-hidden="true"
            className="absolute h-28 w-28 rounded-full border-2 border-[#04A148]/25 bg-[#04A148]/5 tj-anim-ripple-delay"
          />

          {/* Rotating luminous gradient halo ring */}
          <svg
            viewBox="0 0 140 140"
            aria-hidden="true"
            className="absolute h-36 w-36 tj-anim-orbit"
          >
            <defs>
              <linearGradient id="tjLoadHalo" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#04A148" stopOpacity="1" />
                <stop offset="55%" stopColor="#34D399" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFE066" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="70"
              cy="70"
              r="58"
              fill="none"
              stroke="url(#tjLoadHalo)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="128 240"
            />
          </svg>

          {/* Floating Tuenjai Heart Particle (top-right) */}
          <div
            aria-hidden="true"
            className="absolute right-4 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(230,30,42,0.22)] tj-anim-spark"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#E61E2A]">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {/* Floating Golden Star Sparkle (bottom-left) */}
          <div
            aria-hidden="true"
            className="absolute left-5 bottom-6 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_4px_10px_rgba(245,158,11,0.25)] tj-anim-spark-delay"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#F59E0B]">
              <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" />
            </svg>
          </div>

          {/* Center Levitating Tuenjai Emblem */}
          <div className="relative z-10 tj-anim-bob">
            <TuenjaiLogo
              variant="icon"
              priority
              className="h-22 w-22 aspect-square rounded-[24px] shadow-[0_14px_30px_rgba(4,161,72,0.34)] ring-4 ring-white"
            />
          </div>
        </div>

        {/* Brand Title */}
        <h1 className="mt-3 text-lg font-extrabold text-[#0C2918] tracking-tight">
          เตือนใจ Member
        </h1>
        <p className="text-xs font-semibold text-[#027A36] mt-0.5">
          ครบดี ถูกดี คู่ชุมชน
        </p>

        {/* Smooth Sliding Indeterminate Progress Bar */}
        <div
          role="progressbar"
          aria-label={statusText}
          className="mt-5 h-1.5 w-44 rounded-full bg-[#DCEFE3] overflow-hidden"
        >
          <div className="h-full w-16 rounded-full bg-gradient-to-r from-[#027A36] via-[#04A148] to-[#34D399] tj-anim-bar" />
        </div>

        {/* Animated Status Text + 3-Dot Wave */}
        <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 border border-[#04A148]/15 tj-surface-shadow">
          <span className="text-xs font-bold text-[#143723]">{statusText}</span>
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148] tj-anim-dot-1" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148] tj-anim-dot-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#E61E2A] tj-anim-dot-3" />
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
