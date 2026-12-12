import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import LegacyLiffBridge from '@/components/retail/LegacyLiffBridge';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';

/**
 * Phase 1 Foundation placeholder for the public Retail Website root (`/`).
 * Full Retail Website Home will be implemented in a later phase.
 *
 * Important: Does NOT mount LiffProvider, does NOT initialize LIFF,
 * and does NOT trigger LINE Login for regular browser visitors.
 */
export default function RetailRootPage() {
  return (
    <main className="min-h-dvh tj-page-bg text-[#112418] flex items-center justify-center px-5 py-10">
      <LegacyLiffBridge />

      <div className="w-full max-w-md rounded-[24px] bg-white p-6 tj-surface-shadow border border-[#04A148]/14 text-center space-y-5">
        <div className="flex flex-col items-center">
          <TuenjaiLogo
            variant="icon"
            priority
            className="h-14 w-14 aspect-square rounded-2xl shadow-[0_8px_20px_rgba(4,161,72,0.22)] ring-1 ring-[#04A148]/18"
          />
          <h1 className="mt-3.5 text-lg font-extrabold text-[#0C2918] tracking-tight">
            เตือนใจพาณิชย์ · TJ Member
          </h1>
          <p className="mt-1 text-xs font-semibold text-[#027A36]">
            ครบดี ถูกดี คู่ชุมชน
          </p>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">
          หน้าเว็บไซต์หลักอยู่ระหว่างเตรียมโครงสร้างระบบ สามารถเข้าใช้งานบัตรสมาชิกดิจิทัล
          หรือค้นหาสาขาใกล้บ้านได้จากเมนูด้านล่าง
        </p>

        <div className="space-y-2.5 pt-1">
          <Link
            href={MINIAPP_ROUTES.ENTRY}
            className="flex w-full items-center justify-center rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 px-5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(2,122,54,0.24)] transition"
          >
            เปิดบัตรสมาชิก (TJ Member)
          </Link>

          <Link
            href={RETAIL_ROUTES.BRANCHES}
            className="flex w-full items-center justify-center rounded-2xl bg-white border border-[#04A148]/22 text-[#027A36] hover:bg-[#F4FBF6] active:scale-[0.98] py-3 px-5 text-sm font-bold tj-surface-shadow transition"
          >
            ค้นหาสาขาเตือนใจใกล้ฉัน
          </Link>
        </div>
      </div>
    </main>
  );
}
