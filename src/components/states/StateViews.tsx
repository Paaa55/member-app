/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { IconAlertTriangle, IconCheck, IconSparkle } from '@/components/ui/Icons';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';

interface StateProps {
  onRetry?: () => void;
  message?: string;
}

/**
 * White-framed loading screen designed to blend seamlessly with LINE MINI App's white top navbar.
 * Features an organic ~80% green (#04A148 — exact app icon color) liquid puddle surrounded by
 * a clean white margin, handing off directly into LiquidSplashReveal when Home is ready.
 */
export function LoadingView({ statusText = 'กำลังเตรียมบัตรสมาชิกเตือนใจ' }: { statusText?: string }) {
  return (
    <main className="relative w-full min-h-dvh bg-white text-white flex flex-col items-center justify-center px-5 py-8 overflow-hidden">
      {/* Organic ~80% Green Liquid Puddle + Satellite Droplets on Pure White Canvas */}
      <svg
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full tj-liquid-breathe"
      >
        {/* Main organic ~80% liquid splash puddle (leaves soft white border around all 4 edges) */}
        <path
          fill="#04A148"
          d="M 196 76
             C 264 72, 326 110, 344 184
             C 362 258, 352 332, 356 412
             C 360 498, 368 594, 336 672
             C 306 746, 248 776, 186 772
             C 122 768, 66 734, 46 664
             C 24 588, 38 502, 34 420
             C 30 334, 24 238, 56 164
             C 86 94, 134 80, 196 76 Z"
        />
        {/* Subtle luminous surface sheen inside the green water */}
        <path
          fill="#FFFFFF"
          fillOpacity="0.09"
          d="M 195 162
             C 248 160, 294 202, 302 272
             C 310 342, 298 424, 286 500
             C 272 586, 234 624, 184 620
             C 132 616, 94 568, 86 492
             C 78 416, 86 330, 102 258
             C 118 190, 148 164, 195 162 Z"
        />
        {/* Organic trailing watercolor droplets around the white border */}
        <circle cx="54" cy="96" r="14" fill="#04A148" />
        <circle cx="34" cy="128" r="6" fill="#04A148" fillOpacity="0.85" />
        <circle cx="342" cy="108" r="10" fill="#04A148" />
        <circle cx="352" cy="726" r="15" fill="#04A148" />
        <circle cx="322" cy="758" r="7" fill="#04A148" fillOpacity="0.85" />
        <circle cx="48" cy="738" r="11" fill="#04A148" />
      </svg>

      {/* Center Brand Emblem & Status */}
      <div className="relative z-10 w-full max-w-xs flex flex-col items-center text-center">
        <div className="relative flex h-32 w-32 items-center justify-center">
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
            className="absolute h-29 w-29 tj-anim-orbit"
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

/**
 * LINE Login Prompt View — styled with the exact Home Page 2-card design language
 * (Signature Emerald Hero Card + Clean White Action Surface Card).
 */
export function LoginPromptView({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="w-full min-h-dvh tj-page-bg flex items-center justify-center px-4 pt-4 pb-10">
      <div className="w-full max-w-md space-y-3.5">
        {/* Card 1: Signature Emerald Brand Card (Matches Home MembershipCard DNA) */}
        <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25 p-4">
          <TuenjaiCardBackground />

          <div className="relative flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <TuenjaiLogo
                  variant="icon"
                  priority
                  className="h-12 w-12 aspect-square shrink-0 rounded-xl ring-2 ring-white/90 shadow-[0_6px_16px_rgba(2,56,24,0.28)]"
                />
                <div className="min-w-0">
                  <h1 className="text-base font-extrabold text-white tracking-tight leading-tight truncate">
                    เตือนใจ Member
                  </h1>
                  <p className="text-[11px] font-semibold text-emerald-100/95 leading-tight mt-0.5 truncate">
                    ครบดี ถูกดี คู่ชุมชน
                  </p>
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/50 border border-[#FFF08A]/45 px-2.5 py-1 text-[10px] font-extrabold text-[#FFF7C2] backdrop-blur-md">
                <IconSparkle className="w-3 h-3 text-[#FFF08A]" />
                <span>บัตรดิจิทัล</span>
              </span>
            </div>

            {/* Frosted Strip (Matches Home MembershipCard summary strip) */}
            <div className="rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-center gap-2 text-xs font-bold text-[#FFF7C2]">
              <span>สะสมแต้ม</span>
              <span aria-hidden="true" className="text-white/45">·</span>
              <span>คูปองส่วนลด</span>
              <span aria-hidden="true" className="text-white/45">·</span>
              <span>ใช้ได้ทุกสาขา</span>
            </div>
          </div>
        </section>

        {/* Card 2: Clean White Surface Action Card (Matches Home Cards) */}
        <section className="w-full rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/12 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <h2 className="text-sm font-extrabold text-[#0C2918]">
              เข้าสู่ระบบ เตือนใจ Member
            </h2>
          </div>

          <p className="mt-2 mb-4 text-xs text-gray-600 leading-relaxed">
            เข้าสู่ระบบด้วย LINE เพื่อเปิดใช้งานบัตรสมาชิกดิจิทัล สะสมคะแนน และรับคูปองส่วนลดพิเศษทุกสาขา
          </p>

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

          <div className="flex items-center gap-3 my-3">
            <div className="h-px bg-gray-100 flex-1" />
            <span className="text-[11px] font-medium text-gray-400">หรือ</span>
            <div className="h-px bg-gray-100 flex-1" />
          </div>

          <Link
            href="/welcome"
            className="flex items-center justify-center w-full text-center rounded-2xl border border-[#04A148]/25 bg-[#F4FBF6] hover:bg-[#E9F7EF] active:scale-[0.98] text-[#027A36] font-bold py-3 text-xs transition"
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

/**
 * Unregistered LINE Member View — styled with the exact Home Page 2-card design language.
 * Top card previews the user's LINE identity inside a MembershipCard-style emerald card.
 */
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
        {/* Card 1: Emerald LINE Identity Card (Mirrors Home MembershipCard top row) */}
        <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25 p-4">
          <TuenjaiCardBackground />

          <div className="relative flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                {pictureUrl ? (
                  <img
                    src={pictureUrl}
                    alt="LINE Profile"
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/90 shadow-md"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#025625] text-white font-extrabold text-lg ring-2 ring-white/75 shadow-md">
                    {displayName?.charAt(0) || 'ต'}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-emerald-100/90 leading-tight">
                    ยินดีต้อนรับคุณ
                  </p>
                  <h1 className="text-[15px] font-extrabold text-white tracking-tight truncate mt-0.5">
                    {displayName || 'ผู้ใช้งาน LINE'}
                  </h1>
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 border border-[#FFF08A]/50 px-2.5 py-1 text-[10px] font-extrabold text-[#FFF7C2] backdrop-blur-md">
                <IconCheck className="w-3 h-3 text-[#86EFAC]" />
                <span>LINE Connected</span>
              </span>
            </div>

            <div className="rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-2 text-xs">
              <span className="text-emerald-100/95 font-medium">สถานะบัตรสมาชิก</span>
              <span className="font-extrabold text-[#FFF08A]">รอเปิดใช้งาน</span>
            </div>
          </div>
        </section>

        {/* Card 2: White Action Surface Card (Matches Home Cards) */}
        <section className="w-full rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/12 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <h2 className="text-sm font-extrabold text-[#0C2918]">
              ผูกบัญชีเพื่อเปิดบัตรสมาชิก
            </h2>
          </div>

          <p className="mt-2 mb-4 text-xs text-gray-600 leading-relaxed">
            บัญชี LINE ของคุณยังไม่ได้ผูกกับบัตรสมาชิก เตือนใจ Member ลงทะเบียนเพียง 1 นาที เพื่อรับบัตรดิจิทัล สะสมแต้ม และรับคูปองทันที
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
              className="flex items-center justify-center w-full rounded-2xl border border-[#04A148]/25 bg-[#F4FBF6] hover:bg-[#E9F7EF] active:scale-[0.98] text-[#027A36] font-bold py-3 text-xs transition"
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
    <main className="w-full min-h-dvh tj-page-bg flex items-center justify-center px-4 pt-4 pb-10">
      <div className="w-full max-w-md bg-white rounded-[20px] p-6 tj-surface-shadow border border-[#04A148]/14 text-center">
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
