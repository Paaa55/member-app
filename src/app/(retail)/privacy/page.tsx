import type { Metadata } from 'next';
import Link from 'next/link';
import { IconShield } from '@/components/ui/Icons';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { RETAIL_ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'นโยบายความเป็นส่วนตัว (PDPA)',
  description: `นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ของ ${TUENJAI_COMPANY_INFO.legalNameTh} สำหรับเว็บไซต์ค้าปลีกและระบบสมาชิก TJ Member`,
};

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 bg-[#F8FBF9] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <article className="rounded-3xl border border-[#DCECE2] bg-white p-6 sm:p-10 shadow-xs space-y-8">
          {/* Header */}
          <header className="space-y-3 pb-6 border-b border-[#E7F0EA]">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-3 py-1 text-xs font-extrabold text-[#027A36]">
              <IconShield className="w-3.5 h-3.5" />
              <span>PDPA · พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0C2918] tracking-tight">
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </h1>
            <p className="text-xs sm:text-sm text-[#4A6254] leading-relaxed">
              {TUENJAI_COMPANY_INFO.legalNameTh} (“บริษัทฯ”) ให้ความสำคัญกับการคุ้มครองข้อมูลส่วนบุคคลของลูกค้าและสมาชิก
              TJ Member ที่ใช้งานเว็บไซต์และ LINE MINI App ของบริษัทฯ
            </p>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900">
              หมายเหตุเฟส 1: เอกสารฉบับนี้เป็นฉบับร่างมาตรฐานตามโครงสร้างระบบปัจจุบันของ TJ Member
              เพื่อให้ฝ่ายกฎหมายของบริษัทฯ ตรวจสอบและประกาศใช้อย่างเป็นทางการต่อไป
            </div>
          </header>

          {/* Sections */}
          <div className="space-y-6 text-sm text-[#2A4234] leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                1. ข้อมูลส่วนบุคคลที่บริษัทฯ เก็บรวบรวม
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[#3A5344]">
                <li>
                  <strong>ข้อมูลบัญชีสมาชิก:</strong> ชื่อ-นามสกุล, หมายเลขโทรศัพท์มือถือ (ยืนยันผ่านรหัส OTP),
                  วันเดือนปีเกิด (กรณีสมาชิกเลือกกรอกเพื่อรับสิทธิพิเศษเดือนเกิด) และสาขาประจำ
                </li>
                <li>
                  <strong>ข้อมูลจากการเชื่อมต่อ LINE Login / LINE MINI App:</strong> ตัวระบุบัญชี LINE (ผ่าน LINE ID Token
                  ที่ตรวจสอบฝั่งเซิร์ฟเวอร์) และรูปโปรไฟล์สาธารณะจาก LINE เพื่อแสดงผลบนแถบเมนูสมาชิก
                </li>
                <li>
                  <strong>ข้อมูลตำแหน่งที่ตั้ง (Location):</strong> ใช้เฉพาะเมื่อผู้ใช้กดอนุญาตในหน้าค้นหาสาขาใกล้ฉัน
                  เพื่อคำนวณระยะทางไปยัง {TUENJAI_COMPANY_INFO.branchCount} สาขา โดยไม่บันทึกติดตามตำแหน่งถาวร
                </li>
                <li>
                  <strong>คุกกี้ที่จำเป็นต่อระบบ (Strictly Necessary Cookies):</strong> ใช้คุกกี้แบบ{' '}
                  <code className="rounded bg-[#F1F6F3] px-1.5 py-0.5 text-xs">HttpOnly</code> และ{' '}
                  <code className="rounded bg-[#F1F6F3] px-1.5 py-0.5 text-xs">Secure</code> เพื่อรักษาสถานะการเข้าสู่ระบบอย่างปลอดภัย
                  โดยไม่เก็บโทเคนยืนยันตัวตนไว้ใน <code className="rounded bg-[#F1F6F3] px-1.5 py-0.5 text-xs">localStorage</code>
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                2. วัตถุประสงค์ในการใช้ข้อมูล
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[#3A5344]">
                <li>ยืนยันตัวตน สร้างบัญชี และให้บริการสมาชิก TJ Member (สะสมคะแนน แลกรางวัล และคูปอง)</li>
                <li>มอบสิทธิประโยชน์วันเกิดและโปรโมชั่นที่เหมาะกับสาขาใกล้บ้านของสมาชิก</li>
                <li>ป้องกันการทุจริต การสวมสิทธิ์บัญชี และดูแลความปลอดภัยของระบบ</li>
                <li>ปฏิบัติตามข้อกำหนดทางกฎหมายและคำร้องขอของหน่วยงานรัฐที่มีอำนาจ</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                3. มาตรการรักษาความปลอดภัยและการเก็บรักษาข้อมูล
              </h2>
              <p className="text-[#3A5344]">
                บริษัทฯ ใช้การเข้ารหัสการสื่อสารผ่าน HTTPS/TLS, นโยบายความปลอดภัย Content-Security-Policy (CSP),
                และการยืนยันตัวตนผ่านเซิร์ฟเวอร์โดยไม่เปิดเผยรหัสลับในฝั่งเบราว์เซอร์
                พร้อมจำกัดสิทธิ์การเข้าถึงข้อมูลเฉพาะเจ้าหน้าที่ที่เกี่ยวข้องตามระยะเวลาที่จำเป็นต่อการให้บริการสมาชิกหรือที่กฎหมายกำหนด
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                4. สิทธิของเจ้าของข้อมูลส่วนบุคคล (PDPA)
              </h2>
              <p className="text-[#3A5344]">
                คุณมีสิทธิขอเข้าถึง ขอรับสำเนา ขอแก้ไขข้อมูลให้ถูกต้อง (สามารถแก้ไขชื่อแสดงผลได้เองในหน้าโปรไฟล์สมาชิก)
                ขอระงับการใช้ ขอถอนความยินยอม หรือขอลบข้อมูลส่วนบุคคลภายใต้เงื่อนไขที่ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคลกำหนด
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
                5. ช่องทางติดต่อผู้ควบคุมข้อมูลส่วนบุคคล
              </h2>
              <div className="rounded-2xl border border-[#DCECE2] bg-[#F7FBF8] p-4 text-xs sm:text-sm space-y-1">
                <p className="font-extrabold text-[#0C2918]">{TUENJAI_COMPANY_INFO.legalNameTh}</p>
                <p className="text-[#3A5344]">{TUENJAI_COMPANY_INFO.headquartersAddress}</p>
                <p className="text-[#3A5344]">
                  Call Center: {TUENJAI_COMPANY_INFO.callCenterPhone} · สำนักงานใหญ่:{' '}
                  {TUENJAI_COMPANY_INFO.officePhone}
                </p>
              </div>
            </section>
          </div>

          <footer className="pt-5 border-t border-[#E7F0EA] flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
            <Link href={RETAIL_ROUTES.TERMS} className="text-[#027A36] hover:underline">
              อ่านข้อกำหนดการใช้งาน →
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
