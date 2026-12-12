import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import { IconCrown, IconPhone, IconPin } from '@/components/ui/Icons';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

export default function RetailFooter() {
  return (
    <footer className="bg-[#082A18] text-emerald-50 border-t border-[#0E4427]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Verified Corporate Address */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={RETAIL_ROUTES.HOME} className="inline-flex items-center gap-3">
              <TuenjaiLogo variant="header" />
              <div className="leading-tight">
                <p className="text-base font-extrabold text-white">
                  {TUENJAI_COMPANY_INFO.brandNameTh}
                </p>
                <p className="text-xs font-medium text-emerald-300">
                  {TUENJAI_COMPANY_INFO.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm font-bold text-white pt-1">
              {TUENJAI_COMPANY_INFO.legalNameTh}
            </p>
            <p className="text-xs text-emerald-100/80 leading-relaxed max-w-sm">
              {TUENJAI_COMPANY_INFO.headquartersAddress}
            </p>
          </div>

          {/* Column 2: Retail Website Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              เมนูเว็บไซต์
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={RETAIL_ROUTES.HOME}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.PROMOTIONS}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  โปรโมชั่น
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.NEWS}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  ข่าวสารและกิจกรรม
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.BRANCHES}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  ค้นหาสาขา ({TUENJAI_COMPANY_INFO.branchCount} สาขา)
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.FEATURED_PRODUCTS}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  สินค้าแนะนำและมาใหม่
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: TJ Member Access */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              ระบบสมาชิก
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={MINIAPP_ROUTES.ENTRY}
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFF08A] transition"
                >
                  <IconCrown className="w-4 h-4 text-[#FFF08A]" />
                  <span>เข้าสู่ TJ Member</span>
                </a>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.PROMOTIONS}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  สิทธิพิเศษสมาชิก
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.BRANCHES}
                  className="text-emerald-100/85 hover:text-white transition"
                >
                  สาขาที่ร่วมรายการ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact Channels (Only real verified channels) */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              ติดต่อเรา
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-2.5 text-white hover:text-[#FFF08A] font-semibold transition"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <IconPhone className="w-4 h-4 text-[#FFF08A]" />
                </span>
                <span>
                  <span className="block text-[11px] font-medium text-emerald-200/80">
                    Call Center
                  </span>
                  {TUENJAI_COMPANY_INFO.callCenterPhone}
                </span>
              </a>

              <a
                href={`tel:${TUENJAI_COMPANY_INFO.officePhone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-2.5 text-emerald-100/90 hover:text-white transition"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <IconPin className="w-4 h-4 text-[#86EFAC]" />
                </span>
                <span>
                  <span className="block text-[11px] font-medium text-emerald-200/80">
                    สำนักงานใหญ่ (เวียงสระ)
                  </span>
                  {TUENJAI_COMPANY_INFO.officePhone}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Coverage Row */}
        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-emerald-200/75">
          <p>
            © 2569 {TUENJAI_COMPANY_INFO.legalNameTh} (
            {TUENJAI_COMPANY_INFO.brandNameEn}). สงวนลิขสิทธิ์
          </p>
          <p>
            ให้บริการ {TUENJAI_COMPANY_INFO.branchCount} สาขา ใน{' '}
            {TUENJAI_COMPANY_INFO.provinces.length} จังหวัดภาคใต้
          </p>
        </div>
      </div>
    </footer>
  );
}
