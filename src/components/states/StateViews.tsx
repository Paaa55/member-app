/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { IconAlertTriangle, IconCheck, IconCrown } from '@/components/ui/Icons';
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
      <div className="w-full max-w-md space-y-3.5">
        {/* 1. Floating Emerald Brand Card (Exact Home & WelcomePage Style) */}
        <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25">
          <TuenjaiCardBackground />

          <div className="relative p-4.5">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <TuenjaiLogo
                  variant="icon"
                  priority
                  className="h-12 w-12 aspect-square shrink-0 rounded-xl ring-2 ring-white/90 shadow-md"
                />
                <div className="min-w-0">
                  <h1 className="text-base font-extrabold text-white tracking-tight leading-tight truncate">
                    เตือนใจ Member
                  </h1>
                  <p className="text-[11px] font-medium text-emerald-100/95 truncate mt-0.5">
                    ครบดี ถูกดี คู่ชุมชน
                  </p>
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 px-2.5 py-1 border border-[#FFF08A]/50 backdrop-blur-md text-[10px] font-extrabold text-[#FFF7C2]">
                <IconCrown className="w-3 h-3 text-[#FFF08A]" />
                <span>บัตรดิจิทัล</span>
              </span>
            </div>

            <div className="mt-3.5 rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md text-center">
              <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs font-bold text-[#FFF7C2]">
                <span>สะสมแต้ม</span>
                <span aria-hidden="true" className="text-white/45">·</span>
                <span>คูปองส่วนลด</span>
                <span aria-hidden="true" className="text-white/45">·</span>
                <span>ใช้ได้ทุกสาขา</span>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Floating White Action Card (Exact Home & WelcomePage Style) */}
        <section className="w-full rounded-[20px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <h2 className="text-sm font-extrabold text-[#0C2918]">
              เข้าสู่ระบบสมาชิกเตือนใจ
            </h2>
          </div>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">
            เข้าสู่ระบบด้วย LINE เพื่อเปิดใช้งานบัตรสมาชิกดิจิทัล สะสมคะแนน และรับสิทธิพิเศษทุกสาขา
          </p>

          {/* Primary CTA: LINE Login */}
          <button
            onClick={onLogin}
            type="button"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.26)] transition"
          >
            <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
            </svg>
            <span>เข้าสู่ระบบด้วย LINE</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-3.5">
            <div className="h-px bg-gray-100 flex-1" />
            <span className="text-[11px] font-medium text-gray-400">หรือ</span>
            <div className="h-px bg-gray-100 flex-1" />
          </div>

          {/* Secondary CTA */}
          <Link
            href="/welcome"
            className="flex items-center justify-center w-full text-center rounded-2xl border border-[#04A148]/25 bg-[#F4FBF6] text-[#027A36] hover:bg-[#E9F7EF] active:scale-[0.98] font-bold py-3 text-sm transition"
          >
            กลับหน้าต้อนรับ / สมัครด้วยวิธีอื่น
          </Link>
        </section>

        <p className="text-center text-[11px] font-semibold text-[#027A36]/75">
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
      <div className="w-full max-w-md space-y-3.5">
        {/* 1. Floating Emerald LINE Profile Card (Exact Home MembershipCard Style) */}
        <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25">
          <TuenjaiCardBackground />

          <div className="relative p-4.5">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                {pictureUrl ? (
                  <img
                    src={pictureUrl}
                    alt="LINE Profile"
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/90 shadow-md"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#025625] ring-2 ring-white/75 text-white font-extrabold text-base shadow-md">
                    {displayName?.charAt(0) || 'ต'}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-emerald-100/90 leading-tight">
                    ยินดีต้อนรับคุณ
                  </p>
                  <h1 className="text-base font-extrabold text-white tracking-tight leading-snug truncate">
                    {displayName || 'ผู้ใช้งาน LINE'}
                  </h1>
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 px-2.5 py-1 border border-[#FFF08A]/50 backdrop-blur-md text-[10px] font-extrabold text-[#FFF7C2]">
                <IconCheck className="w-3 h-3 text-[#86EFAC]" />
                <span>เชื่อมต่อ LINE</span>
              </span>
            </div>

            {/* Frosted Status Strip matching MembershipCard */}
            <div className="mt-3.5 rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-semibold text-emerald-100/90 block">
                  สถานะบัตรสมาชิก
                </span>
                <span className="text-xs font-extrabold text-white block mt-0.5 truncate">
                  ยังไม่ผูกบัตรสมาชิก
                </span>
              </div>

              <div className="text-right pl-3 shrink-0 border-l border-white/15">
                <span className="text-[10px] font-semibold text-emerald-100/90 block">
                  ลงทะเบียนเร็ว
                </span>
                <span className="text-sm font-black text-[#FFF08A] block mt-0.5 leading-tight">
                  ~1 นาที
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Floating White Action Card (Exact Home Surface Style) */}
        <section className="w-full rounded-[20px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <h2 className="text-sm font-extrabold text-[#0C2918]">
              เปิดใช้งานบัตรสมาชิกดิจิทัล
            </h2>
          </div>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">
            ผูกบัญชี LINE กับ เตือนใจ Member เพื่อสะสมแต้ม รับคูปองส่วนลด และใช้งานบาร์โค้ดหน้าร้านได้ทันที
          </p>

          <div className="space-y-2.5">
            <Link
              href="/register/line"
              className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.26)] transition"
            >
              <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
              </svg>
              <span>ดำเนินการสมัครสมาชิกด้วย LINE</span>
            </Link>

            <Link
              href="/welcome"
              className="flex items-center justify-center w-full rounded-2xl border border-[#04A148]/25 bg-[#F4FBF6] text-[#027A36] font-bold py-3 text-sm hover:bg-[#E9F7EF] active:scale-[0.98] transition"
            >
              เลือกวิธีสมัครอื่น
            </Link>
          </div>
        </section>

        <p className="text-center text-[11px] font-semibold text-[#027A36]/75">
          เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
        </p>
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
