import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconChevronRight,
  IconCrown,
  IconPhone,
  IconPin,
  IconSparkle,
} from '@/components/ui/Icons';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

const CATEGORY_FOOTER_LINKS = [
  { label: 'สินค้าทั้งหมด', href: RETAIL_ROUTES.PRODUCTS },
  { label: 'เครื่องครัวและภาชนะ', href: `${RETAIL_ROUTES.PRODUCTS}?category=kitchen` },
  { label: 'ของใช้ในบ้าน', href: `${RETAIL_ROUTES.PRODUCTS}?category=home` },
  { label: 'จัดเก็บและตะกร้า', href: `${RETAIL_ROUTES.PRODUCTS}?category=storage` },
  { label: 'เครื่องเขียนและสำนักงาน', href: `${RETAIL_ROUTES.PRODUCTS}?category=stationery` },
  { label: 'อุปกรณ์ช่างและสวน', href: `${RETAIL_ROUTES.PRODUCTS}?category=tools` },
];

export default function RetailFooter() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#072E19] via-[#052313] to-[#03160C] text-emerald-50">
      {/* Signature Tuenjai 3-Color Brand Accent Ribbon */}
      <div className="h-1.5 w-full flex" aria-hidden="true">
        <span className="flex-1 bg-[#04A148]" />
        <span className="w-28 bg-[#FFF08A]" />
        <span className="w-20 bg-[#E61E2A]" />
      </div>

      {/* Subtle Architectural Mesh Overlay */}
      <div className="absolute inset-0 tj-card-mesh opacity-12 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 lg:pt-12">
        {/* Top Highlighted TJ Member + Branch Discovery Banner */}
        <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-[#04A148]/30 via-[#047A37]/25 to-[#063B1F]/70 p-5 sm:p-7 backdrop-blur-xs shadow-[0_14px_40px_rgba(0,0,0,0.28)] mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF08A] px-2.5 py-0.5 text-[10px] font-black text-[#062E18]">
                  <IconCrown className="w-3 h-3" />
                  <span>TJ MEMBER</span>
                </span>
                <span className="text-[11px] font-semibold text-emerald-200">
                  สิทธิพิเศษเฉพาะลูกค้าเตือนใจพาณิชย์
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight">
                ช้อปคุ้มทุกวัน สะสมแต้ม รับคูปองส่วนลดที่สาขาใกล้บ้านคุณ
              </h2>
              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] font-bold text-emerald-100">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1">
                  <IconSparkle className="w-3 h-3 text-[#FFF08A]" />
                  <span>25 บาท = 1 แต้ม</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1">
                  <IconSparkle className="w-3 h-3 text-[#FFF08A]" />
                  <span>คูปองส่วนลดสมาชิก</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1">
                  <IconSparkle className="w-3 h-3 text-[#FFF08A]" />
                  <span>สิทธิพิเศษเดือนเกิด</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={MINIAPP_ROUTES.ENTRY}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF08A] hover:bg-[#FDE047] px-5 py-3 text-xs sm:text-sm font-extrabold text-[#062E18] shadow-md transition"
              >
                <IconCrown className="w-4 h-4" />
                <span>เข้าสู่ TJ Member</span>
              </a>
              <Link
                href={RETAIL_ROUTES.BRANCHES}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-3 text-xs sm:text-sm font-bold text-white transition"
              >
                <IconPin className="w-4 h-4 text-[#86EFAC]" />
                <span>ค้นหาสาขา ({TUENJAI_COMPANY_INFO.branchCount})</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main 12-Column Architectural Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7">
          {/* Column 1: Square 1:1 Brand Emblem, Address & 9 Southern Provinces */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={RETAIL_ROUTES.HOME} className="inline-flex items-center gap-3.5 group">
              <TuenjaiLogo
                variant="header"
                className="h-14 w-14 rounded-2xl p-2 ring-2 ring-white/25 group-hover:brightness-110 transition"
              />
              <div className="leading-tight">
                <p className="text-lg font-extrabold text-white tracking-tight">
                  {TUENJAI_COMPANY_INFO.brandNameTh}
                </p>
                <p className="text-xs font-bold text-[#FFF08A] mt-0.5">
                  {TUENJAI_COMPANY_INFO.tagline}
                </p>
                <p className="text-[11px] text-emerald-200/75 mt-0.5">
                  {TUENJAI_COMPANY_INFO.brandNameEn}
                </p>
              </div>
            </Link>

            <div className="space-y-1">
              <p className="text-xs font-extrabold text-white">
                {TUENJAI_COMPANY_INFO.legalNameTh}
              </p>
              <p className="text-xs text-emerald-100/75 leading-relaxed">
                {TUENJAI_COMPANY_INFO.headquartersAddress}
              </p>
            </div>

            {/* Verified 9 Southern Thailand Provinces Coverage Pills */}
            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                พื้นที่ให้บริการ {TUENJAI_COMPANY_INFO.provinces.length} จังหวัดภาคใต้
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TUENJAI_COMPANY_INFO.provinces.map((province) => (
                  <Link
                    key={province}
                    href={RETAIL_ROUTES.BRANCHES}
                    className="rounded-md bg-white/8 hover:bg-[#04A148]/40 border border-white/10 px-2 py-0.5 text-[11px] font-medium text-emerald-100/90 hover:text-white transition"
                  >
                    {province}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Shopping & Product Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              หมวดหมู่สินค้า
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {CATEGORY_FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-emerald-100/80 hover:text-white hover:translate-x-0.5 transition"
                  >
                    <IconChevronRight className="w-3.5 h-3.5 text-emerald-400/70" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Website Navigation & Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              เมนูหลัก
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href={RETAIL_ROUTES.HOME}
                  className="text-emerald-100/80 hover:text-white transition"
                >
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.PROMOTIONS}
                  className="text-emerald-100/80 hover:text-white transition"
                >
                  โปรโมชั่นทั้งหมด
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.NEWS}
                  className="text-emerald-100/80 hover:text-white transition"
                >
                  ข่าวสารและกิจกรรม
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.BRANCHES}
                  className="text-emerald-100/80 hover:text-white transition"
                >
                  ค้นหาสาขาใกล้ฉัน
                </Link>
              </li>
              <li>
                <a
                  href={MINIAPP_ROUTES.ENTRY}
                  className="inline-flex items-center gap-1.5 font-bold text-[#FFF08A] hover:underline transition"
                >
                  <IconCrown className="w-3.5 h-3.5" />
                  <span>ระบบสมาชิก TJ Member</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Customer Care Contact Hub + Mini Member Card */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              ศูนย์บริการลูกค้า
            </h3>

            <div className="rounded-2xl border border-white/12 bg-white/6 p-4 space-y-3">
              <a
                href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-3 group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#04A148] text-white shadow-sm group-hover:scale-105 transition">
                  <IconPhone className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Call Center
                  </span>
                  <span className="text-base font-black text-white group-hover:text-[#FFF08A] tracking-wide transition">
                    {TUENJAI_COMPANY_INFO.callCenterPhone}
                  </span>
                </div>
              </a>

              <div className="h-px bg-white/10" />

              <a
                href={`tel:${TUENJAI_COMPANY_INFO.officePhone.replace(/[^0-9]/g, '')}`}
                className="flex items-center justify-between text-xs text-emerald-100/85 hover:text-white transition"
              >
                <span>สำนักงานใหญ่ (เวียงสระ)</span>
                <span className="font-bold text-white">{TUENJAI_COMPANY_INFO.officePhone}</span>
              </a>
            </div>

            {/* Digital TJ Member Quick Access Card */}
            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#86EFAC]/25 bg-gradient-to-r from-[#04A148] to-[#026B2F] p-3.5 shadow-md hover:brightness-105 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <TuenjaiLogo
                  variant="header"
                  className="h-9 w-9 rounded-lg p-1 bg-white/15 ring-white/30 shadow-none"
                />
                <div className="min-w-0 leading-tight">
                  <p className="text-xs font-extrabold text-white truncate">
                    บัตรสมาชิกดิจิทัล TJ Member
                  </p>
                  <p className="text-[10px] text-emerald-100/90 truncate">
                    เปิดใช้งานผ่าน LINE หรือเว็บ
                  </p>
                </div>
              </div>
              <IconChevronRight className="w-4 h-4 text-[#FFF08A] shrink-0 group-hover:translate-x-0.5 transition" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="mt-10 pt-5 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-emerald-200/75">
          <p>
            © 2569 {TUENJAI_COMPANY_INFO.legalNameTh} ({TUENJAI_COMPANY_INFO.brandNameEn}).
            สงวนลิขสิทธิ์
          </p>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white/8 px-3 py-1 text-[11px] font-bold text-emerald-100">
              {TUENJAI_COMPANY_INFO.branchCount} สาขา · {TUENJAI_COMPANY_INFO.tagline}
            </span>
            <a
              href="#top"
              className="rounded-full border border-white/20 hover:border-[#FFF08A] hover:text-[#FFF08A] px-3 py-1 text-[11px] font-bold transition"
            >
              ขึ้นด้านบน ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
