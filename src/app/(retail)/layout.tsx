import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import RetailHeader from '@/components/retail/RetailHeader';
import RetailFooter from '@/components/retail/RetailFooter';
import { RetailAuthProvider } from '@/providers/RetailAuthProvider';

export const metadata: Metadata = {
  title: {
    default: 'เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน | Tuenjai Panit Group',
    template: '%s | เตือนใจพาณิชย์',
  },
  description:
    'เว็บไซต์หลัก บริษัท เตือนใจพาณิชย์กรุ๊ป จำกัด ครบดี ถูกดี คู่ชุมชน ชมโปรโมชั่น ข่าวสารกิจกรรม ค้นหาสาขาใกล้บ้านทั่วภาคใต้ และเข้าสู่ระบบสมาชิก TJ Member',
};

/**
 * Retail Website Route Group Layout.
 * Intentionally isolated from LiffProvider so public retail pages
 * never initialize LIFF or trigger automatic LINE login.
 */
export default function RetailLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <RetailAuthProvider>
      <div className="min-h-dvh flex flex-col bg-white text-[#112418] selection:bg-[#04A148]/20">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#025625] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <RetailHeader />
        <div id="main-content" className="flex-1 flex flex-col">
          {children}
        </div>
        <RetailFooter />
      </div>
    </RetailAuthProvider>
  );
}
