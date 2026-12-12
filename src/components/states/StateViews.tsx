/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { MINIAPP_ROUTES } from '@/lib/routes';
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

function PreviewBarcodeGraphic() {
  return (
    <svg
      viewBox="0 0 180 28"
      aria-hidden="true"
      className="h-6 w-32 shrink-0 text-[#0C2918]"
      fill="currentColor"
    >
      <rect x="0" y="0" width="3" height="28" rx="0.8" />
      <rect x="6" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="10" y="0" width="4" height="28" rx="0.8" />
      <rect x="17" y="0" width="2" height="28" rx="0.5" />
      <rect x="22" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="27" y="0" width="5" height="28" rx="0.8" />
      <rect x="35" y="0" width="2" height="28" rx="0.5" />
      <rect x="40" y="0" width="3" height="28" rx="0.8" />
      <rect x="46" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="51" y="0" width="4" height="28" rx="0.8" />
      <rect x="58" y="0" width="2" height="28" rx="0.5" />
      <rect x="63" y="0" width="3.5" height="28" rx="0.8" />
      <rect x="70" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="75" y="0" width="2.5" height="28" rx="0.8" />
      <rect x="81" y="0" width="4.5" height="28" rx="0.8" />
      <rect x="89" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="94" y="0" width="3" height="28" rx="0.8" />
      <rect x="100" y="0" width="2" height="28" rx="0.5" />
      <rect x="105" y="0" width="4" height="28" rx="0.8" />
      <rect x="112" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="117" y="0" width="3" height="28" rx="0.8" />
      <rect x="123" y="0" width="5" height="28" rx="0.8" />
      <rect x="131" y="0" width="2" height="28" rx="0.5" />
      <rect x="136" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="141" y="0" width="4" height="28" rx="0.8" />
      <rect x="148" y="0" width="2" height="28" rx="0.5" />
      <rect x="153" y="0" width="3" height="28" rx="0.8" />
      <rect x="159" y="0" width="1.5" height="28" rx="0.5" />
      <rect x="164" y="0" width="4.5" height="28" rx="0.8" />
      <rect x="172" y="0" width="2" height="28" rx="0.5" />
      <rect x="177" y="0" width="3" height="28" rx="0.8" />
    </svg>
  );
}

export function LoginPromptView({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="w-full min-h-dvh tj-page-bg flex flex-col px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between gap-5">
        {/* Zone 1: Airy Brand Header & Editorial Headline */}
        <header className="space-y-3">
          <div className="flex items-center gap-2.5">
            <TuenjaiLogo
              variant="icon"
              priority
              className="h-9 w-9 aspect-square shrink-0 rounded-[10px] shadow-[0_4px_12px_rgba(4,161,72,0.22)] ring-1 ring-[#04A148]/18"
            />
            <div className="leading-none">
              <p className="text-[13px] font-extrabold text-[#0C2918] tracking-tight">
                TJ Member
              </p>
              <p className="text-[10px] font-semibold text-[#027A36] mt-0.5">
                ครบดี ถูกดี คู่ชุมชน
              </p>
            </div>
          </div>

          <div>
            <h1 className="text-[22px] font-extrabold text-[#0C2918] tracking-tight leading-snug">
              เข้าสู่ระบบ<br />เตือนใจ Member
            </h1>
            <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
              เชื่อมต่อด้วย LINE เพื่อเปิดบัตรสมาชิกดิจิทัลและดูคะแนนสะสมของคุณ
            </p>
          </div>
        </header>

        {/* Zone 2: Floating Home-Style Membership Card Showcase Centerpiece */}
        <section
          aria-label="ตัวอย่างบัตรสมาชิกดิจิทัล"
          className="relative w-full my-auto"
        >
          <div
            aria-hidden="true"
            className="mx-3 -mb-3 h-5 rounded-t-[18px] bg-[#04A148]/14 border-t border-x border-[#04A148]/18"
          />

          <div className="relative w-full overflow-hidden rounded-[22px] tj-card-shadow text-white border border-white/25">
            <TuenjaiCardBackground />

            <div className="relative p-4.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <TuenjaiLogo
                    variant="icon"
                    className="h-10 w-10 aspect-square shrink-0 rounded-xl ring-2 ring-white/85 shadow-sm"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-white leading-tight truncate">
                      เตือนใจ Member
                    </p>
                    <p className="text-[11px] text-emerald-100/90 truncate mt-0.5">
                      Digital Member Card
                    </p>
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 px-2.5 py-1 border border-[#FFF08A]/55 backdrop-blur-md text-[10px] font-extrabold text-[#FFF7C2]">
                  <IconCrown className="w-3 h-3 text-[#FFF08A]" />
                  <span>บัตรดิจิทัล</span>
                </span>
              </div>

              <div className="mt-3.5 rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold text-emerald-100/90 block">
                    สะสมคะแนนทุกยอดช้อป
                  </span>
                  <span className="text-xs font-extrabold text-white block mt-0.5">
                    25 บาท = 1 แต้ม
                  </span>
                </div>
                <div className="text-right pl-3 border-l border-white/15">
                  <span className="text-[10px] font-semibold text-emerald-100/90 block">
                    สิทธิพิเศษ
                  </span>
                  <span className="text-xs font-black text-[#FFF08A] block mt-0.5">
                    คูปอง · ใช้ได้ทุกสาขา
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-white/96 px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-sm">
                <PreviewBarcodeGraphic />
                <span className="shrink-0 rounded-full bg-[#E9F7EF] px-2.5 py-1 text-[10px] font-extrabold text-[#027A36]">
                  สแกนหน้าร้าน
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Zone 3: Bottom Thumb-Zone Actions */}
        <footer className="space-y-2.5">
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
            href={MINIAPP_ROUTES.WELCOME}
            className="flex items-center justify-center w-full text-center rounded-2xl bg-white border border-[#04A148]/22 text-[#027A36] hover:bg-[#F4FBF6] active:scale-[0.98] font-bold py-3 text-sm tj-surface-shadow transition"
          >
            กลับหน้าต้อนรับ / สมัครด้วยวิธีอื่น
          </Link>

          <p className="text-center text-[10px] font-semibold text-[#027A36]/70 pt-1">
            เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
          </p>
        </footer>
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
    <main className="w-full min-h-dvh tj-page-bg flex flex-col px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between gap-5">
        {/* Zone 1: Airy Brand Header & Personalized Greeting */}
        <header className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <TuenjaiLogo
                variant="icon"
                priority
                className="h-9 w-9 aspect-square shrink-0 rounded-[10px] shadow-[0_4px_12px_rgba(4,161,72,0.22)] ring-1 ring-[#04A148]/18"
              />
              <div className="leading-none">
                <p className="text-[13px] font-extrabold text-[#0C2918] tracking-tight">
                  TJ Member
                </p>
                <p className="text-[10px] font-semibold text-[#027A36] mt-0.5">
                  ครบดี ถูกดี คู่ชุมชน
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7EF] border border-[#04A148]/20 px-2.5 py-1 text-[10px] font-extrabold text-[#027A36]">
              <IconCheck className="w-3 h-3" />
              <span>เชื่อมต่อ LINE แล้ว</span>
            </span>
          </div>

          <div>
            <h1 className="text-[22px] font-extrabold text-[#0C2918] tracking-tight leading-snug">
              ยินดีต้อนรับคุณ<br />{displayName || 'ผู้ใช้งาน LINE'}
            </h1>
            <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
              บัญชี LINE ของคุณพร้อมแล้ว ผูกบัตรสมาชิกเพื่อเปิดใช้งานบาร์โค้ดและสะสมแต้มได้ทันที
            </p>
          </div>
        </header>

        {/* Zone 2: Personalized Floating Membership Card Preview Centerpiece */}
        <section
          aria-label="ตัวอย่างบัตรสมาชิกของคุณ"
          className="relative w-full my-auto"
        >
          <div
            aria-hidden="true"
            className="mx-3 -mb-3 h-5 rounded-t-[18px] bg-[#04A148]/14 border-t border-x border-[#04A148]/18"
          />

          <div className="relative w-full overflow-hidden rounded-[22px] tj-card-shadow text-white border border-white/25">
            <TuenjaiCardBackground />

            <div className="relative p-4.5">
              {/* Personalized Top Row matching Home MembershipCard */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  {pictureUrl ? (
                    <img
                      src={pictureUrl}
                      alt="LINE Profile"
                      className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white/90 shadow-md"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#025625] ring-2 ring-white/75 text-white font-extrabold text-base shadow-md">
                      {displayName?.charAt(0) || 'ต'}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-white leading-snug truncate">
                      {displayName || 'ผู้ใช้งาน LINE'}
                    </p>
                    <p className="text-[11px] text-emerald-100/90 truncate">
                      สมาชิกใหม่ เตือนใจ Member
                    </p>
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 px-2.5 py-1 border border-[#FFF08A]/55 backdrop-blur-md text-[10px] font-extrabold text-[#FFF7C2]">
                  <IconCrown className="w-3 h-3 text-[#FFF08A]" />
                  <span>รอเปิดบัตร</span>
                </span>
              </div>

              {/* Frosted Status Strip matching Home MembershipCard */}
              <div className="mt-3.5 rounded-2xl bg-[#013A18]/32 border border-white/15 px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold text-emerald-100/90">
                  สถานะบัญชี
                </span>
                <span className="text-xs font-extrabold text-[#FFF08A]">
                  ยังไม่ผูกบัตรสมาชิก
                </span>
              </div>

              {/* Bottom White Barcode Preview Plate */}
              <div className="mt-3 rounded-2xl bg-white/96 px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-sm">
                <PreviewBarcodeGraphic />
                <span className="shrink-0 rounded-full bg-[#E9F7EF] px-2.5 py-1 text-[10px] font-extrabold text-[#027A36]">
                  พร้อมใช้งานทันที
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Zone 3: Bottom Thumb-Zone Actions */}
        <footer className="space-y-2.5">
          <Link
            href={MINIAPP_ROUTES.REGISTER_LINE}
            className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.28)] transition"
          >
            <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
            </svg>
            <span>ดำเนินการสมัครสมาชิกด้วย LINE</span>
          </Link>

          <Link
            href={MINIAPP_ROUTES.WELCOME}
            className="flex items-center justify-center w-full text-center rounded-2xl bg-white border border-[#04A148]/22 text-[#027A36] hover:bg-[#F4FBF6] active:scale-[0.98] font-bold py-3 text-sm tj-surface-shadow transition"
          >
            เลือกวิธีสมัครอื่น
          </Link>

          <p className="text-center text-[10px] font-semibold text-[#027A36]/70 pt-1">
            เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
          </p>
        </footer>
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
