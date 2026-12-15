import type { Metadata } from 'next';
import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconChevronRight,
  IconCrown,
  IconPhone,
  IconPin,
  IconShield,
  IconStore,
} from '@/components/ui/Icons';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'เกี่ยวกับเรา',
  description: `รู้จัก ${TUENJAI_COMPANY_INFO.legalNameTh} (${TUENJAI_COMPANY_INFO.brandNameEn}) ครบดี ถูกดี คู่ชุมชน ให้บริการ ${TUENJAI_COMPANY_INFO.branchCount} สาขาใน ${TUENJAI_COMPANY_INFO.provinces.length} จังหวัดภาคใต้`,
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      {/* Corporate Hero Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#025625] via-[#037433] to-[#02441E] text-white">
        <div className="absolute inset-0 tj-card-mesh opacity-15 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center rounded-full bg-[#FFF08A]/18 border border-[#FFF08A]/35 px-3 py-1 text-xs font-extrabold text-[#FFF08A]">
                {TUENJAI_COMPANY_INFO.brandNameEn}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {TUENJAI_COMPANY_INFO.legalNameTh}
              </h1>
              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                ร้านค้าปลีกยุคใหม่ภายใต้แนวคิด “{TUENJAI_COMPANY_INFO.tagline}”
                เคียงข้างชุมชนและครอบครัวในพื้นที่ภาคใต้กว่า {TUENJAI_COMPANY_INFO.branchCount} สาขา
              </p>
            </div>

            <div className="shrink-0">
              <TuenjaiLogo
                variant="header"
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-3xl p-3 shadow-xl ring-2 ring-white/25"
              />
            </div>
          </div>

          {/* Verified Key Numbers */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs px-5 py-4">
              <p className="text-2xl sm:text-3xl font-black text-[#FFF08A] tabular-nums">
                {TUENJAI_COMPANY_INFO.branchCount} สาขา
              </p>
              <p className="mt-1 text-xs text-emerald-100/85">
                พร้อมให้บริการสินค้าอุปโภคบริโภคและของใช้ประจำวัน
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs px-5 py-4">
              <p className="text-2xl sm:text-3xl font-black text-[#FFF08A] tabular-nums">
                {TUENJAI_COMPANY_INFO.provinces.length} จังหวัด
              </p>
              <p className="mt-1 text-xs text-emerald-100/85">
                ครอบคลุมพื้นที่ให้บริการหลักในภาคใต้ของประเทศไทย
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs px-5 py-4">
              <p className="text-2xl sm:text-3xl font-black text-[#FFF08A]">
                TJ Member
              </p>
              <p className="mt-1 text-xs text-emerald-100/85">
                บัตรสมาชิกดิจิทัล สะสมแต้ม รับคูปอง ผ่าน LINE MINI App และเว็บไซต์
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Overview & Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-[#0C2918] tracking-tight">
              ความมุ่งมั่นในการให้บริการชุมชน
            </h2>
            {TUENJAI_COMPANY_INFO.aboutOverview.map((paragraph) => (
              <p key={paragraph} className="text-sm sm:text-base text-[#3A5344] leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="rounded-2xl border border-dashed border-[#BFD9C9] bg-[#F6FBF8] px-4 py-3 text-xs text-[#4C6858]">
              {TUENJAI_COMPANY_INFO.aboutPlaceholderNote}
            </div>
          </div>

          {/* Verified Headquarters & Contact Card */}
          <aside className="lg:col-span-5 rounded-3xl border border-[#DCECE2] bg-[#F7FBF8] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#027A36] text-white">
                <IconStore className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#0C2918]">ข้อมูลสำนักงานใหญ่</h3>
                <p className="text-xs text-[#546E5F]">{TUENJAI_COMPANY_INFO.legalNameTh}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-[#2A4234]">
              <p className="flex items-start gap-2">
                <IconPin className="w-4 h-4 text-[#04A148] shrink-0 mt-0.5" />
                <span>{TUENJAI_COMPANY_INFO.headquartersAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <IconPhone className="w-4 h-4 text-[#04A148] shrink-0" />
                <span>
                  Call Center:{' '}
                  <a
                    href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
                    className="font-extrabold text-[#027A36] hover:underline"
                  >
                    {TUENJAI_COMPANY_INFO.callCenterPhone}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <IconPhone className="w-4 h-4 text-[#04A148] shrink-0" />
                <span>
                  สำนักงานใหญ่:{' '}
                  <a
                    href={`tel:${TUENJAI_COMPANY_INFO.officePhone.replace(/[^0-9]/g, '')}`}
                    className="font-extrabold text-[#027A36] hover:underline"
                  >
                    {TUENJAI_COMPANY_INFO.officePhone}
                  </a>
                </span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                href={RETAIL_ROUTES.BRANCHES}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#027A36] hover:bg-[#025625] px-4 py-2 text-xs font-extrabold text-white transition"
              >
                <span>ค้นหาสาขาใกล้ฉัน</span>
                <IconChevronRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={MINIAPP_ROUTES.ENTRY}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C6DFD0] bg-white hover:bg-[#EFF8F2] px-4 py-2 text-xs font-extrabold text-[#027A36] transition"
              >
                <IconCrown className="w-3.5 h-3.5" />
                <span>เข้าสู่ TJ Member</span>
              </a>
            </div>
          </aside>
        </div>

        {/* 3 Service Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TUENJAI_COMPANY_INFO.servicePillars.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-[#E2EFE7] bg-white p-5 shadow-xs space-y-2"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9F7EF] text-xs font-black text-[#027A36]">
                0{idx + 1}
              </span>
              <h3 className="text-base font-extrabold text-[#0C2918]">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-[#4A6254] leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        {/* Coverage Provinces + Legal Links */}
        <div className="rounded-3xl border border-[#DCECE2] bg-[#F8FCF9] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
              พื้นที่ให้บริการครอบคลุม {TUENJAI_COMPANY_INFO.provinces.length} จังหวัดภาคใต้
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {TUENJAI_COMPANY_INFO.provinces.map((province) => (
                <span
                  key={province}
                  className="rounded-full bg-white border border-[#D4E6DB] px-3 py-1 text-xs font-bold text-[#1D3E2B]"
                >
                  {province}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs font-bold text-[#027A36]">
            <Link
              href={RETAIL_ROUTES.PRIVACY}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#D4E6DB] hover:border-[#04A148] px-3.5 py-2 transition"
            >
              <IconShield className="w-3.5 h-3.5" />
              <span>นโยบายความเป็นส่วนตัว (PDPA)</span>
            </Link>
            <Link
              href={RETAIL_ROUTES.TERMS}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#D4E6DB] hover:border-[#04A148] px-3.5 py-2 transition"
            >
              <span>ข้อกำหนดการใช้งาน</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
