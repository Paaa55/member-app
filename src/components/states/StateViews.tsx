/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import {
  IconAlertTriangle,
  IconBarcode,
  IconCoins,
  IconTicket,
} from '@/components/ui/Icons';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';

interface StateProps {
  onRetry?: () => void;
  message?: string;
}

/**
 * Full-screen brand green (#04A148 — exact app icon color) loading screen.
 * Hands off seamlessly into LiquidSplashReveal when the Home screen is ready.
 */
export function LoadingView({ statusText = 'กำลังเตรียมบัตรสมาชิกเตือนใจ' }: { statusText?: string }) {
  return (
    <main className="relative w-full min-h-dvh bg-[#04A148] text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Subtle ambient water glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.16)_0%,rgba(4,161,72,0)_64%)]"
      />

      <div className="relative z-10 w-full max-w-xs flex flex-col items-center text-center">
        {/* Soft Water Ripple Brand Emblem Stage */}
        <div className="relative flex h-34 w-34 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute h-24 w-24 rounded-full border border-white/40 bg-white/10 tj-anim-ripple"
          />
          <span
            aria-hidden="true"
            className="absolute h-28 w-28 rounded-full border border-white/25 tj-anim-ripple"
            style={{ animationDelay: '0.9s' }}
          />

          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="absolute h-30 w-30 tj-anim-orbit"
          >
            <defs>
              <linearGradient id="tjLoadHaloSoft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#FFF08A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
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

          <div className="relative z-10 tj-anim-bob">
            <TuenjaiLogo
              variant="icon"
              priority
              className="h-20 w-20 aspect-square rounded-[22px] shadow-[0_12px_28px_rgba(1,59,25,0.28)] ring-4 ring-white/95"
            />
          </div>
        </div>

        <h1 className="mt-2.5 text-base font-extrabold text-white tracking-tight">
          เตือนใจ Member
        </h1>
        <p className="text-[11px] font-medium text-emerald-100/95 mt-0.5">
          ครบดี ถูกดี คู่ชุมชน
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/16 px-4 py-1.5 border border-white/25 backdrop-blur-md">
          <span className="text-xs font-semibold text-white">{statusText}</span>
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white tj-anim-dot-1" />
            <span className="h-1.5 w-1.5 rounded-full bg-white tj-anim-dot-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-white tj-anim-dot-3" />
          </span>
        </div>
      </div>
    </main>
  );
}

/** Alias kept for backwards compatibility; uses the exact same unified view */
export function CheckingView() {
  return <LoadingView statusText="กำลังโหลดข้อมูลสมาชิก" />;
}

export function LoginPromptView({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="w-full min-h-dvh tj-page-bg flex items-center justify-center px-4 pt-4 pb-10">
      <div className="w-full max-w-md">
        <section className="w-full overflow-hidden bg-white rounded-[24px] tj-surface-shadow border border-[#04A148]/14 text-center">
          {/* Lush Emerald Hero matching Home Card */}
          <div className="relative px-6 pt-5 pb-5 text-white overflow-hidden">
            <TuenjaiCardBackground />

            <div className="relative flex flex-col items-center">
              <TuenjaiLogo
                variant="icon"
                priority
                className="h-20 w-20 rounded-[22px] ring-4 ring-white/95 shadow-[0_12px_28px_rgba(2,56,24,0.32)]"
              />
              <h1 className="mt-4 text-xl font-extrabold text-white tracking-tight">
                เตือนใจ Member
              </h1>
              <p className="mt-1 text-xs font-semibold text-emerald-100/95 tracking-wide">
                บัตรสมาชิกดิจิทัล · ครบดี ถูกดี คู่ชุมชน
              </p>

              {/* Compact Feature Pills */}
              <div className="mt-5 grid grid-cols-3 gap-2 w-full">
                <div className="rounded-2xl bg-[#013A18]/32 border border-white/15 px-2 py-2.5 backdrop-blur-sm">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#06B853] to-[#027A36] text-white shadow-xs">
                    <IconBarcode className="w-4 h-4" />
                  </div>
                  <p className="mt-1.5 text-[11px] font-bold text-white leading-tight">
                    สแกนสะสมไว
                  </p>
                </div>

                <div className="rounded-2xl bg-[#013A18]/32 border border-white/15 px-2 py-2.5 backdrop-blur-sm">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-xs">
                    <IconCoins className="w-4 h-4" />
                  </div>
                  <p className="mt-1.5 text-[11px] font-bold text-white leading-tight">
                    แลกแต้มคุ้ม
                  </p>
                </div>

                <div className="rounded-2xl bg-[#013A18]/32 border border-white/15 px-2 py-2.5 backdrop-blur-sm">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B47] to-[#D91620] text-white shadow-xs">
                    <IconTicket className="w-4 h-4" />
                  </div>
                  <p className="mt-1.5 text-[11px] font-bold text-white leading-tight">
                    คูปองพิเศษ
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
              ยินดีต้อนรับสู่ เตือนใจ Member
            </h2>
            <p className="text-xs text-gray-600 mt-1.5 mb-5 leading-relaxed">
              เข้าสู่ระบบด้วย LINE เพื่อเปิดใช้งานบัตรสมาชิกดิจิทัล สะสมคะแนน และรับสิทธิพิเศษทุกสาขา
            </p>

            <button
              onClick={onLogin}
              type="button"
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.28)] transition"
            >
              <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
              </svg>
              <span>เข้าสู่ระบบด้วย LINE</span>
            </button>

            <Link
              href="/welcome"
              className="mt-3.5 block w-full rounded-2xl border border-[#04A148]/25 py-3 text-xs font-bold text-[#027A36] hover:bg-[#E9F7EF] transition"
            >
              กลับหน้าต้อนรับ / สมัครด้วยวิธีอื่น
            </Link>
          </div>
        </section>

        <p className="text-center text-[11px] font-semibold text-[#027A36]/75 mt-4">
          เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
        </p>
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
    <main className="w-full min-h-dvh tj-page-bg flex items-center justify-center px-4 pt-4 pb-10">
      <div className="w-full max-w-md">
        <section className="w-full overflow-hidden bg-white rounded-[24px] tj-surface-shadow border border-[#04A148]/14 text-center">
          {/* Brand Emerald Header */}
          <div className="relative px-6 pt-5 pb-9 text-white overflow-hidden">
            <TuenjaiCardBackground />
            <div className="relative flex items-center justify-center gap-2.5">
              <TuenjaiLogo
                variant="icon"
                priority
                className="h-10 w-10 rounded-xl ring-2 ring-white/90 shadow-md"
              />
              <div className="text-left">
                <p className="text-sm font-extrabold text-white leading-tight">
                  เตือนใจ Member
                </p>
                <p className="text-[11px] font-medium text-emerald-100/95">
                  ครบดี ถูกดี คู่ชุมชน
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6">
            {/* Overlapping LINE Profile Avatar */}
            <div className="relative z-10 -mt-9 mb-3 flex justify-center">
              {pictureUrl ? (
                <img
                  src={pictureUrl}
                  alt="LINE Profile"
                  className="h-18 w-18 rounded-full object-cover ring-4 ring-white shadow-md"
                />
              ) : (
                <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[#04A148] text-white font-extrabold text-xl ring-4 ring-white shadow-md">
                  {displayName?.charAt(0) || 'ต'}
                </div>
              )}
            </div>

            <span className="inline-flex items-center rounded-full bg-[#E9F7EF] border border-[#04A148]/15 px-3 py-0.5 text-[11px] font-bold text-[#027A36]">
              เชื่อมต่อ LINE สำเร็จ
            </span>

            <h2 className="mt-2.5 text-lg font-extrabold text-[#0C2918]">
              ยินดีต้อนรับคุณ {displayName || 'ผู้ใช้งาน LINE'}
            </h2>
            <p className="text-xs text-gray-600 mt-1.5 mb-5 leading-relaxed">
              บัญชี LINE ของคุณยังไม่ได้ผูกกับบัตรสมาชิก เตือนใจ Member<br />
              ลงทะเบียนเพียง 1 นาที เพื่อรับบัตรดิจิทัลและสิทธิพิเศษทันที
            </p>

            <div className="space-y-2.5">
              <Link
                href="/register/line"
                className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.25)] transition"
              >
                <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
                </svg>
                <span>ดำเนินการสมัครสมาชิกด้วย LINE</span>
              </Link>

              <Link
                href="/welcome"
                className="block w-full rounded-2xl border border-[#04A148]/25 text-[#027A36] font-bold py-3 text-xs hover:bg-[#E9F7EF] transition"
              >
                เลือกวิธีสมัครอื่น
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export function ApiErrorView({ message, onRetry }: StateProps) {
  return (
    <main className="min-h-dvh tj-page-bg flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-md bg-white rounded-[24px] p-6 tj-surface-shadow border border-[#04A148]/14 text-center">
        <div className="flex items-center justify-center gap-2 mb-5">
          <TuenjaiLogo variant="icon" className="h-9 w-9 rounded-xl" />
          <span className="text-sm font-extrabold text-[#0C2918]">เตือนใจ Member</span>
        </div>

        <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#C81622] border border-[#E61E2A]/15 mb-3">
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
