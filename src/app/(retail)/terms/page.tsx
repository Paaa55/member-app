import type { Metadata } from 'next';
import Link from 'next/link';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { RETAIL_ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'ข้อกำหนดการใช้งาน',
  description: `ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์และระบบสมาชิก TJ Member ของ ${TUENJAI_COMPANY_INFO.legalNameTh}`,
};

export default function TermsOfServicePage() {
  return (
    <main className="flex-1 bg-[#F8FBF9] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <article className="rounded-3xl border border-[#DCECE2] bg-white p-6 sm:p-10 shadow-xs space-y-8">
          <header className="space-y-3 pb-6 border-b border-[#E7F0EA]">
            <span className="inline-flex items-center rounded-full bg-[#EFF8F2] px-3 py-1 text-xs font-extrabold text-[#027A36]">
              Terms of Service
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0C2918] tracking-tight">
              ข้อกำหนดและเงื่อนไขการใช้งาน
            </h1>
            <p className="text-xs sm:text-sm text-[#4A6254] leading-relaxed">
              ข้อกำหนดฉบับนี้ใช้บังคับกับการเข้าใช้งานเว็บไซต์ {TUENJAI_COMPANY_INFO.brandNameTh} และบริการสมาชิก
              TJ Member ของ {TUENJAI_COMPANY_INFO.legalNameTh}
            </p>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900">
              หมายเหตุเฟส 1: เอกสารฉบับนี้เป็นฉบับร่างมาตรฐานสำหรับการเปิดใช้งานเฟสแรก
              เพื่อให้บริษัทฯ ปรับปรุงถ้อยคำเพิ่มเติมตามเงื่อนไขทางการค้าจริงต่อไป
            </div>
          </header>

          <div className="space-y-6 text-sm text-[#2A4234] leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                1. ขอบเขตการให้บริการเว็บไซต์ในเฟสที่ 1
              </h2>
              <p className="text-[#3A5344]">
                รายการสินค้า ราคา และแคมเปญโปรโมชั่นบางส่วนที่ระบุเครื่องหมาย “DEMO” บนเว็บไซต์ในเฟสแรก
                จัดทำขึ้นเพื่อแสดงตัวอย่างแคตตาล็อกและยังไม่เปิดรับคำสั่งซื้อหรือชำระเงินออนไลน์
                ราคาจำหน่ายจริง เงื่อนไขโปรโมชั่น และจำนวนสินค้าคงเหลือให้ยึดตามหน้าร้านทั้ง{' '}
                {TUENJAI_COMPANY_INFO.branchCount} สาขาเป็นหลัก
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                2. การสมัครและการใช้งานบัญชีสมาชิก TJ Member
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[#3A5344]">
                <li>ผู้สมัครต้องให้ข้อมูลที่เป็นความจริง โดยเฉพาะหมายเลขโทรศัพท์มือถือที่สามารถรับรหัสยืนยัน OTP ได้</li>
                <li>สมาชิกแต่ละรายรับผิดชอบต่อความปลอดภัยของบัญชี LINE และอุปกรณ์ที่ใช้เข้าสู่ระบบ</li>
                <li>คะแนนสะสม คูปอง และสิทธิประโยชน์สมาชิกไม่สามารถแลกเปลี่ยนหรือทอนเป็นเงินสดได้ และเป็นไปตามเงื่อนไขที่บริษัทฯ กำหนด</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                3. การใช้งานที่ต้องห้าม
              </h2>
              <p className="text-[#3A5344]">
                ห้ามนำระบบไปใช้ในทางทุจริต พยายามเข้าถึงข้อมูลหรือบัญชีของผู้อื่น ใช้โปรแกรมอัตโนมัติรบกวนการทำงานของเซิร์ฟเวอร์
                หรือดัดแปลงบาร์โค้ด/คูปองสมาชิกโดยไม่ได้รับอนุญาต บริษัทฯ สงวนสิทธิ์ระงับบัญชีหากตรวจพบการใช้งานที่ผิดปกติ
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                4. ทรัพย์สินทางปัญญาและการปรับปรุงเงื่อนไข
              </h2>
              <p className="text-[#3A5344]">
                เครื่องหมายการค้า โลโก้ ข้อความ และสื่อออกแบบทั้งหมดบนเว็บไซต์เป็นสิทธิ์ของ{' '}
                {TUENJAI_COMPANY_INFO.legalNameTh} บริษัทฯ อาจปรับปรุงข้อกำหนดการใช้งานเป็นครั้งคราวให้สอดคล้องกับการพัฒนาบริการในเฟสถัดไป
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                5. การติดต่อสอบถาม
              </h2>
              <p className="text-[#3A5344]">
                หากมีคำถามเกี่ยวกับเงื่อนไขการใช้งานหรือระบบสมาชิก TJ Member สามารถติดต่อ Call Center ได้ที่{' '}
                <a
                  href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
                  className="font-extrabold text-[#027A36] hover:underline"
                >
                  {TUENJAI_COMPANY_INFO.callCenterPhone}
                </a>{' '}
                หรือสำนักงานใหญ่ {TUENJAI_COMPANY_INFO.officePhone}
              </p>
            </section>
          </div>

          <footer className="pt-5 border-t border-[#E7F0EA] flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
            <Link href={RETAIL_ROUTES.PRIVACY} className="text-[#027A36] hover:underline">
              อ่านนโยบายความเป็นส่วนตัว (PDPA) →
            </Link>
            <Link href={RETAIL_ROUTES.HOME} className="text-[#4A6254] hover:text-[#0C2918]">
              ← กลับหน้าแรก
            </Link>
          </footer>
        </article>
      </div>
    </main>
  );
}
