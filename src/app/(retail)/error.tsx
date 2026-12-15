'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { IconAlertTriangle, IconHome, IconRefresh } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';

export default function RetailError({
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
    console.error('[Retail ErrorBoundary]', error);
  }, [error]);

  return (
    <main className="flex-1 flex items-center justify-center bg-[#F4FAF6] px-4 py-16 text-[#0C2918]">
      <div className="w-full max-w-lg rounded-3xl border border-[#DCECE2] bg-white p-7 sm:p-9 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]">
          <IconAlertTriangle className="w-6 h-6" />
        </div>

        <h1 className="mt-4 text-xl sm:text-2xl font-black tracking-tight text-[#0C2918]">
          ขออภัย เกิดข้อผิดพลาดในการแสดงผล
        </h1>
        <p className="mt-2 text-sm text-[#4A6254] leading-relaxed">
          ระบบไม่สามารถโหลดข้อมูลหน้านี้ได้ชั่วคราว กรุณาลองโหลดใหม่อีกครั้ง
          หรือเลือกเมนูอื่นจากแถบด้านบนได้เลยครับ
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
            <span>ลองใหม่อีกครั้ง</span>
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
