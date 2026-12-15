import type { Metadata } from 'next';
import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconHome,
  IconPin,
  IconShoppingBag,
  IconTag,
} from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

export const metadata: Metadata = {
  title: 'ไม่พบหน้าที่ต้องการ (404)',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center bg-gradient-to-b from-[#F4FAF6] via-white to-[#EEF7F1] px-4 py-12 text-[#0C2918]">
      <div className="w-full max-w-lg rounded-3xl border border-[#DCECE2] bg-white p-7 sm:p-9 text-center shadow-[0_20px_50px_rgba(2,86,37,0.08)]">
        <div className="flex justify-center">
          <TuenjaiLogo
            variant="header"
            className="h-14 w-14 rounded-2xl p-2 shadow-sm ring-1 ring-[#04A148]/15"
          />
        </div>

        <span className="mt-5 inline-flex items-center rounded-full bg-[#FFF1F2] border border-[#FECDD3] px-3 py-1 text-xs font-extrabold text-[#C81622] tracking-wide">
          ERROR 404
        </span>

        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-[#0C2918]">
          ไม่พบหน้าที่คุณต้องการ
        </h1>
        <p className="mt-2 text-sm text-[#4A6254] leading-relaxed">
          ลิงก์นี้อาจถูกย้าย ลบออก หรือพิมพ์ที่อยู่ไม่ถูกต้อง สามารถกลับไปเลือกชมโปรโมชั่น
          สินค้า หรือค้นหาสาขาเตือนใจใกล้บ้านได้จากด้านล่างครับ
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <Link
            href={RETAIL_ROUTES.HOME}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#027A36] hover:bg-[#025625] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition active:scale-[0.98]"
          >
            <IconHome className="w-4 h-4" />
            <span>กลับหน้าแรก</span>
          </Link>
          <Link
            href={RETAIL_ROUTES.PRODUCTS}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D4E6DB] bg-[#F4FAF6] hover:bg-[#E7F6ED] px-5 py-3 text-sm font-extrabold text-[#027A36] transition"
          >
            <IconShoppingBag className="w-4 h-4" />
            <span>ดูสินค้าทั้งหมด</span>
          </Link>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E6F0EA] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold text-[#3D5B49]">
          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="inline-flex items-center gap-1.5 hover:text-[#027A36] transition"
          >
            <IconTag className="w-3.5 h-3.5 text-[#E61E2A]" />
            <span>โปรโมชั่นล่าสุด</span>
          </Link>
          <Link
            href={RETAIL_ROUTES.BRANCHES}
            className="inline-flex items-center gap-1.5 hover:text-[#027A36] transition"
          >
            <IconPin className="w-3.5 h-3.5 text-[#04A148]" />
            <span>ค้นหา {TUENJAI_COMPANY_INFO.branchCount} สาขาใกล้ฉัน</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
