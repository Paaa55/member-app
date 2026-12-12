'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLiff } from '@/providers/LiffProvider';
import { MINIAPP_ROUTES } from '@/lib/routes';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import { IconCheck, IconCrown, IconPhone } from '@/components/ui/Icons';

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

export default function WelcomeView() {
  const router = useRouter();

  const {
    loading,
    error,
    isLoggedIn,
    user,
    login,
  } = useLiff();

  function handleLineRegister() {
    if (loading) return;

    if (!isLoggedIn) {
      login();
      return;
    }

    router.push(MINIAPP_ROUTES.REGISTER_LINE);
  }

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
              บัตรสมาชิกดิจิทัล<br />คู่ชุมชนเตือนใจ
            </h1>
            <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
              สมัครฟรี เพื่อสะสมแต้ม รับคูปองส่วนลด และสแกนใช้งานได้ทุกสาขา
            </p>
          </div>
        </header>

        {/* Zone 2: Floating Home-Style Membership Card Showcase Centerpiece */}
        <section
          aria-label="ตัวอย่างบัตรสมาชิกดิจิทัล"
          className="relative w-full my-auto"
        >
          {/* Soft subtle back card layer for realistic Wallet depth */}
          <div
            aria-hidden="true"
            className="mx-3 -mb-3 h-5 rounded-t-[18px] bg-[#04A148]/14 border-t border-x border-[#04A148]/18"
          />

          <div className="relative w-full overflow-hidden rounded-[22px] tj-card-shadow text-white border border-white/25">
            <TuenjaiCardBackground />

            <div className="relative p-4.5">
              {/* Top Row matching Home MembershipCard */}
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
                  <span>สมาชิกฟรี</span>
                </span>
              </div>

              {/* Middle Frosted Strip matching Home MembershipCard */}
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

              {/* Bottom White Barcode Preview Plate matching Home MembershipCard */}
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
          {error && (
            <p className="text-xs font-semibold text-[#C81622] bg-[#FFF1F2] border border-[#E61E2A]/20 rounded-xl px-3.5 py-2.5 text-center">
              {error}
            </p>
          )}

          {user && (
            <div className="px-3 py-2 bg-[#E9F7EF] border border-[#04A148]/18 rounded-xl flex items-center justify-center gap-2 text-center">
              <IconCheck className="w-3.5 h-3.5 text-[#027A36] shrink-0" />
              <p className="text-[11px] font-bold text-[#0C2918] truncate">
                เชื่อมต่อ LINE แล้ว: {user.displayName}
              </p>
            </div>
          )}

          {/* Primary CTA: LINE Register */}
          <button
            onClick={handleLineRegister}
            disabled={loading}
            type="button"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] disabled:opacity-50 text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.28)] transition"
          >
            <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
            </svg>
            <span>
              {loading
                ? 'กำลังเชื่อมต่อ...'
                : isLoggedIn
                  ? 'ดำเนินการสมัครด้วย LINE'
                  : 'สมัครสมาชิกด้วย LINE'}
            </span>
          </button>

          {/* Secondary CTA: Phone Register */}
          <Link
            href={MINIAPP_ROUTES.REGISTER_PHONE}
            className="flex items-center justify-center gap-2 w-full text-center rounded-2xl bg-white border border-[#04A148]/22 text-[#027A36] hover:bg-[#F4FBF6] active:scale-[0.98] font-bold py-3 text-sm tj-surface-shadow transition"
          >
            <IconPhone className="w-4 h-4" />
            <span>สมัครสมาชิกด้วยเบอร์โทรศัพท์</span>
          </Link>

          <p className="text-center text-[10px] font-semibold text-[#027A36]/70 pt-1">
            เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
          </p>
        </footer>
      </div>
    </main>
  );
}
