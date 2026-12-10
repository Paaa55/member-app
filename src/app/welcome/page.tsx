'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLiff } from '@/providers/LiffProvider';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import { IconCheck, IconCrown, IconPhone } from '@/components/ui/Icons';

export default function WelcomePage() {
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

    router.push('/register/line');
  }

  return (
    <main className="w-full min-h-dvh tj-page-bg flex items-center justify-center px-4 pt-4 pb-10">
      <div className="w-full max-w-md space-y-3.5">
        {/* 1. Floating Emerald Brand Card (Exact Home MembershipCard Style) */}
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

            {/* Frosted Strip matching MembershipCard Summary Strip */}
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

        {/* 2. Floating White Action Card (Exact Home Surface Style) */}
        <section className="w-full rounded-[20px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <h2 className="text-sm font-extrabold text-[#0C2918]">
              ยินดีต้อนรับสมาชิกเตือนใจ
            </h2>
          </div>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">
            สมัครสมาชิกฟรี เพื่อเปิดบัตรบาร์โค้ดดิจิทัล สะสมคะแนน และรับสิทธิพิเศษทุกสาขา
          </p>

          {/* Primary CTA: LINE Register */}
          <button
            onClick={handleLineRegister}
            disabled={loading}
            type="button"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] disabled:opacity-50 text-white font-bold py-3.5 text-sm shadow-[0_8px_20px_rgba(6,199,85,0.26)] transition"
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

          {/* Divider */}
          <div className="flex items-center gap-3 my-3.5">
            <div className="h-px bg-gray-100 flex-1" />
            <span className="text-[11px] font-medium text-gray-400">หรือ</span>
            <div className="h-px bg-gray-100 flex-1" />
          </div>

          {/* Secondary CTA: Phone Register (Soft Mint Style matching Home/Modals) */}
          <Link
            href="/register/phone"
            className="flex items-center justify-center gap-2 w-full text-center rounded-2xl border border-[#04A148]/25 bg-[#F4FBF6] text-[#027A36] hover:bg-[#E9F7EF] active:scale-[0.98] font-bold py-3 text-sm transition"
          >
            <IconPhone className="w-4 h-4" />
            <span>สมัครสมาชิกด้วยเบอร์โทรศัพท์</span>
          </Link>

          {error && (
            <p className="mt-3.5 text-xs font-semibold text-[#C81622] bg-[#FFF1F2] border border-[#E61E2A]/20 rounded-xl px-3.5 py-2.5 text-center">
              {error}
            </p>
          )}

          {user && (
            <div className="mt-3.5 px-3 py-2.5 bg-[#F4FBF6] border border-[#04A148]/18 rounded-xl flex items-center justify-center gap-2 text-center">
              <IconCheck className="w-4 h-4 text-[#027A36] shrink-0" />
              <p className="text-xs font-bold text-[#0C2918] truncate">
                เข้าสู่ระบบ LINE แล้ว: {user.displayName}
              </p>
            </div>
          )}
        </section>

        <p className="text-center text-[11px] font-semibold text-[#027A36]/75">
          เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
        </p>
      </div>
    </main>
  );
}
