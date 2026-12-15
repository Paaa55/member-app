'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import { IconAlertTriangle, IconHome, IconRefresh } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';

export default function RootError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest =
    error instanceof Error && 'digest' in error && typeof error.digest === 'string'
      ? error.digest
      : null;

  useEffect(() => {
    console.error('[App ErrorBoundary]', error);
  }, [error]);

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center bg-gradient-to-b from-[#F4FAF6] via-white to-[#EEF7F1] px-4 py-12 text-[#0C2918]">
      <div className="w-full max-w-lg rounded-3xl border border-[#DCECE2] bg-white p-7 sm:p-9 text-center shadow-[0_20px_50px_rgba(2,86,37,0.08)]">
        <div className="flex justify-center">
          <TuenjaiLogo
            variant="header"
            className="h-14 w-14 rounded-2xl p-2 shadow-sm ring-1 ring-[#04A148]/15"
          />
        </div>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-3 py-1 text-xs font-extrabold text-[#C2410C]">
          <IconAlertTriangle className="w-3.5 h-3.5" />
          <span>เกิดข้อผิดพลาดชั่วคราว</span>
        </div>

        <h1 className="mt-3 text-xl sm:text-2xl font-black tracking-tight text-[#0C2918]">
          ไม่สามารถโหลดหน้านี้ได้ในขณะนี้
        </h1>
        <p className="mt-2 text-sm text-[#4A6254] leading-relaxed">
          ขออภัยในความไม่สะดวก ระบบพบปัญหาขัดข้องชั่วคราว กรุณาลองโหลดใหม่อีกครั้ง
          หรือกลับไปยังหน้าแรกครับ
        </p>

        {digest && (
          <p className="mt-3 text-[11px] font-mono text-[#6B7E72]">
            รหัสอ้างอิง: {digest}
          </p>
        )}

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => retry()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#027A36] hover:bg-[#025625] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition active:scale-[0.98]"
          >
            <IconRefresh className="w-4 h-4" />
            <span>ลองโหลดใหม่อีกครั้ง</span>
          </button>
          <Link
            href={RETAIL_ROUTES.HOME}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D4E6DB] bg-[#F4FAF6] hover:bg-[#E7F6ED] px-5 py-3 text-sm font-extrabold text-[#027A36] transition"
          >
            <IconHome className="w-4 h-4" />
            <span>กลับหน้าแรก</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
