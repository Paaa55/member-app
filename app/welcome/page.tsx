'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLiff } from '../components/LiffProvider';
import TuenjaiLogo from '../components/TuenjaiLogo';
import { IconCheck, IconPhone, IconSparkle, IconStar, IconTicket } from '../components/Icons';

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
    <main className="min-h-screen tj-page-bg flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        {/* Flagship Brand Hero Card */}
        <section className="overflow-hidden rounded-[30px] bg-white tj-surface-shadow border border-[#04A148]/15">
          {/* Vibrant Tuenjai Brand Banner */}
          <div className="relative tj-card-gradient px-6 pt-8 pb-7 text-center text-white overflow-hidden">
            <div className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-white/30 via-[#E61E2A]/90 to-amber-300/75" />
            <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-44 w-44 rounded-full bg-[#02471F]/45 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 opacity-20 tj-card-mesh" />

            <div className="relative flex flex-col items-center">
              <TuenjaiLogo variant="hero" priority className="shadow-[0_10px_28px_rgba(2,56,24,0.28)]" />

              <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-4 tracking-tight">
                เตือนใจ Member
              </h1>
              <p className="text-xs text-white/90 mt-1 font-medium">
                สมาชิกคนสำคัญของ Tuenjai Panit Group
              </p>

              {/* Quick Perks Strip */}
              <div className="mt-5 grid grid-cols-3 gap-2 w-full">
                <div className="rounded-2xl bg-[#013A18]/35 border border-white/15 px-2 py-2.5 backdrop-blur-xs">
                  <IconStar className="w-4 h-4 text-[#FFE066] mx-auto" />
                  <p className="text-[11px] font-bold text-white mt-1">สะสมแต้ม</p>
                </div>
                <div className="rounded-2xl bg-[#013A18]/35 border border-white/15 px-2 py-2.5 backdrop-blur-xs">
                  <IconTicket className="w-4 h-4 text-[#86EFAC] mx-auto" />
                  <p className="text-[11px] font-bold text-white mt-1">คูปองส่วนลด</p>
                </div>
                <div className="rounded-2xl bg-[#013A18]/35 border border-white/15 px-2 py-2.5 backdrop-blur-xs">
                  <IconSparkle className="w-4 h-4 text-amber-200 mx-auto" />
                  <p className="text-[11px] font-bold text-white mt-1">ใช้ได้ทุกสาขา</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Section */}
          <div className="p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-[#0C2918] text-center">
              ยินดีต้อนรับสมาชิกเตือนใจ
            </h2>

            <p className="text-xs text-gray-600 text-center mt-1.5 mb-6 leading-relaxed">
              สมัครสมาชิกฟรี เพื่อรับบัตรดิจิทัล สะสมคะแนน และสิทธิพิเศษทุกการใช้จ่าย
            </p>

            {/* LINE Register */}
            <button
              onClick={handleLineRegister}
              disabled={loading}
              type="button"
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] disabled:opacity-50 text-white font-bold py-4 shadow-[0_8px_20px_rgba(6,199,85,0.28)] transition"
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
            <div className="flex items-center gap-3 my-5">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-xs font-medium text-gray-400">หรือ</span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Phone Register */}
            <Link
              href="/register/phone"
              className="flex items-center justify-center gap-2 w-full text-center rounded-2xl border-2 border-[#027A36] text-[#027A36] hover:bg-[#E9F7EF] active:scale-[0.98] font-bold py-3.5 transition"
            >
              <IconPhone className="w-4 h-4" />
              <span>สมัครสมาชิกด้วยเบอร์โทรศัพท์</span>
            </Link>

            {error && (
              <p className="text-xs font-medium text-[#C81622] bg-[#FFF1F2] border border-[#E61E2A]/20 rounded-xl px-3.5 py-2.5 text-center mt-4">
                {error}
              </p>
            )}

            {user && (
              <div className="mt-5 p-3 bg-[#E9F7EF] border border-[#04A148]/20 rounded-2xl flex items-center justify-center gap-2 text-center">
                <IconCheck className="w-4 h-4 text-[#027A36] shrink-0" />
                <p className="text-xs font-semibold text-[#0C2918]">
                  เข้าสู่ระบบ LINE แล้ว: {user.displayName}
                </p>
              </div>
            )}
          </div>
        </section>

        <p className="text-center text-xs font-semibold text-[#027A36]/80 mt-5">
          เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
        </p>
      </div>
    </main>
  );
}
