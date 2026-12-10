'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLiff } from '@/providers/LiffProvider';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import { IconCheck, IconPhone } from '@/components/ui/Icons';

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
    <main className="w-full min-h-dvh tj-page-bg flex items-start sm:items-center justify-center px-4 pt-2 pb-4 sm:py-6">
      <div className="w-full max-w-md">
        {/* Main Welcome Card */}
        <section className="w-full overflow-hidden rounded-[24px] bg-white tj-surface-shadow border border-[#04A148]/14">
          {/* Lush Emerald Hero matching Home Membership Card */}
          <div className="relative px-6 pt-5 pb-5 text-center text-white overflow-hidden">
            <TuenjaiCardBackground />

            <div className="relative flex flex-col items-center">
              {/* Crisp Square Brand Emblem */}
              <TuenjaiLogo
                variant="icon"
                priority
                className="h-18 w-18 rounded-[20px] ring-4 ring-white/95 shadow-[0_12px_28px_rgba(2,56,24,0.32)]"
              />

              <h1 className="mt-3.5 text-xl font-extrabold text-white tracking-tight">
                เตือนใจ Member
              </h1>
              <p className="mt-1 text-xs font-semibold text-emerald-100/95 tracking-wide">
                ครบดี ถูกดี คู่ชุมชน · Tuenjai Panit Group
              </p>

              {/* Inline Highlights Text Row (Replaces 3 cards for a clean, calm hero) */}
              <p className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-bold text-[#FFF7C2]">
                <span>สะสมแต้ม</span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span>คูปองส่วนลด</span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span>ใช้ได้ทุกสาขา</span>
              </p>
            </div>
          </div>

          {/* Actions Area */}
          <div className="p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918] text-center">
              ยินดีต้อนรับสมาชิกเตือนใจ
            </h2>
            <p className="mt-1.5 mb-5 text-xs text-gray-600 text-center leading-relaxed">
              สมัครสมาชิกฟรี เพื่อเปิดบัตรบาร์โค้ดดิจิทัล สะสมคะแนน และรับคูปองส่วนลดพิเศษทุกสาขา
            </p>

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

            {/* Divider */}
            <div className="flex items-center gap-3 my-3.5">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-xs font-medium text-gray-400">หรือ</span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Secondary CTA: Phone Register */}
            <Link
              href="/register/phone"
              className="flex items-center justify-center gap-2 w-full text-center rounded-2xl border-2 border-[#027A36] text-[#027A36] hover:bg-[#E9F7EF] active:scale-[0.98] font-bold py-3 text-sm transition"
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
              <div className="mt-3.5 p-2.5 bg-[#E9F7EF] border border-[#04A148]/20 rounded-2xl flex items-center justify-center gap-2 text-center">
                <IconCheck className="w-4 h-4 text-[#027A36] shrink-0" />
                <p className="text-xs font-bold text-[#0C2918] truncate">
                  เข้าสู่ระบบ LINE แล้ว: {user.displayName}
                </p>
              </div>
            )}
          </div>
        </section>

        <p className="text-center text-[11px] font-semibold text-[#027A36]/75 mt-3">
          เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
        </p>
      </div>
    </main>
  );
}
