import Link from 'next/link';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import BackToTopButton from '@/components/retail/BackToTopButton';
import LineAddFriendQrCard from '@/components/retail/LineAddFriendQrCard';
import RevealOnScroll from '@/components/retail/RevealOnScroll';
import {
  IconChevronRight,
  IconCrown,
  IconPhone,
  IconPin,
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

      {/* Subtle Architectural Mesh Overlay & Ambient Floating Glow */}
      <div className="absolute inset-0 tj-card-mesh opacity-12 pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#10B981]/14 blur-3xl tj-float-slow"
      />

      <RevealOnScroll direction="up" className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 lg:pt-12">
        {/* Top Row: Brand Identity (1:1 Square Logo) + Direct Contact Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/12">
          <div className="flex items-start sm:items-center gap-4">
            <Link href={RETAIL_ROUTES.HOME} className="shrink-0 group">
              <TuenjaiLogo
                variant="header"
                className="h-14 w-14 rounded-2xl p-2 ring-2 ring-white/25 group-hover:brightness-110 transition"
              />
            </Link>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-lg font-extrabold text-white tracking-tight">
                  {TUENJAI_COMPANY_INFO.brandNameTh}
                </p>
                <span className="rounded-full bg-[#FFF08A]/18 border border-[#FFF08A]/35 px-2.5 py-0.5 text-[10px] font-extrabold text-[#FFF08A]">
                  {TUENJAI_COMPANY_INFO.tagline}
                </span>
              </div>
              <p className="text-xs font-bold text-emerald-100/90">
                {TUENJAI_COMPANY_INFO.legalNameTh}
              </p>
              <p className="text-xs text-emerald-200/75 leading-relaxed max-w-lg">
                {TUENJAI_COMPANY_INFO.headquartersAddress}
              </p>
            </div>
          </div>

          {/* Direct Verified Phone Contacts */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/8 hover:bg-white/14 px-4 py-2.5 transition group"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#04A148] text-white shadow-sm group-hover:scale-105 transition">
                <IconPhone className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Call Center
                </span>
                <span className="text-sm font-black text-white group-hover:text-[#FFF08A] transition">
                  {TUENJAI_COMPANY_INFO.callCenterPhone}
                </span>
              </div>
            </a>

            <a
              href={`tel:${TUENJAI_COMPANY_INFO.officePhone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/5 hover:bg-white/10 px-4 py-2.5 transition"
            >
              <IconPin className="w-4 h-4 text-[#86EFAC] shrink-0" />
              <div className="leading-tight">
                <span className="block text-[10px] font-semibold text-emerald-200/80">
                  สำนักงานใหญ่
                </span>
                <span className="text-xs font-extrabold text-white">
                  {TUENJAI_COMPANY_INFO.officePhone}
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Main Balanced 12-Column Footer Grid (Categories + Links + LINE Add Friend QR Hub) */}
        <div className="py-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7 items-start">
          {/* Column 1: Shopping & Product Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              หมวดหมู่สินค้า
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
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

          {/* Column 2: Website Navigation & Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
              เมนูหลักและบริการ
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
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
                  ค้นหาสาขาใกล้ฉัน ({TUENJAI_COMPANY_INFO.branchCount} สาขา)
                </Link>
              </li>
              <li>
                <Link
                  href={RETAIL_ROUTES.ABOUT}
                  className="text-emerald-100/80 hover:text-white transition"
                >
                  เกี่ยวกับเตือนใจพาณิชย์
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

          {/* Column 3: LINE Official Add Friend QR Code Card */}
          <div className="sm:col-span-2 lg:col-span-6">
            <LineAddFriendQrCard variant="footer" />
          </div>
        </div>

        {/* Bottom Legal & Animated Back-to-Top Row */}
        <div className="pt-5 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-emerald-200/75">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-emerald-100/85">
              <Link href={RETAIL_ROUTES.ABOUT} className="hover:text-[#FFF08A] transition">
                เกี่ยวกับเรา
              </Link>
              <Link href={RETAIL_ROUTES.PRIVACY} className="hover:text-[#FFF08A] transition">
                นโยบายความเป็นส่วนตัว (PDPA)
              </Link>
              <Link href={RETAIL_ROUTES.TERMS} className="hover:text-[#FFF08A] transition">
                ข้อกำหนดการใช้งาน
              </Link>
            </div>
            <p>
              © 2569 {TUENJAI_COMPANY_INFO.legalNameTh} ({TUENJAI_COMPANY_INFO.brandNameEn}).
              สงวนลิขสิทธิ์
            </p>
            <p className="text-[11px] text-emerald-200/60">
              *ภาพแคมเปญ สินค้า ราคา และ QR Code เป็นข้อมูลตัวอย่าง (DEMO) ยังไม่เปิดสั่งซื้อออนไลน์
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <BackToTopButton />
          </div>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
