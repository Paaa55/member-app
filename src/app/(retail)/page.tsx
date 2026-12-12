import type { Metadata } from 'next';
import Link from 'next/link';
import LegacyLiffBridge from '@/components/retail/LegacyLiffBridge';
import FullBleedHero from '@/features/retail/home/FullBleedHero';
import SpecialForYouSection from '@/features/retail/home/SpecialForYouSection';
import NewTryProductsSection from '@/features/retail/home/NewTryProductsSection';
import DailyAndHotDealsSection from '@/features/retail/home/DailyAndHotDealsSection';
import TjMemberShowcaseSection from '@/features/retail/home/TjMemberShowcaseSection';
import ActivityBannerSection from '@/features/retail/home/ActivityBannerSection';
import HighlightsSection from '@/features/retail/home/HighlightsSection';
import BranchDiscoverySection from '@/features/retail/home/BranchDiscoverySection';
import {
  ACTIVITY_BANNER_SLIDES,
  HOME_FULL_HERO_SLIDES,
  HOME_HIGHLIGHTS,
  SPECIAL_FOR_YOU_DATA,
  TJ_MEMBER_BENTO,
} from '@/data/retail/homeShowcase';
import { DEMO_PRODUCTS } from '@/data/retail/products';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { IconCrown, IconPhone, IconPin, IconTag } from '@/components/ui/Icons';

export const metadata: Metadata = {
  title: 'เตือนใจพาณิชย์ · พิเศษสำหรับคุณ โปรดีๆ มีให้ทุกวัน & TJ Member',
  description:
    'เว็บไซต์หลัก เตือนใจพาณิชย์กรุ๊ป ครบดี ถูกดี คู่ชุมชน ชมโปรดีๆ มีให้ทุกวัน ลดอย่างแรง สินค้าแนะนำ กิจกรรม สิทธิพิเศษสมาชิก TJ Member และค้นหา 36 สาขาทั่วภาคใต้',
};

/**
 * Promotion-led & Campaign-driven Thai Retail Homepage (`/`).
 *
 * Clean white-canvas rhythm inspired by Thai modern convenience/retail flagships,
 * crafted 100% in Tuenjai Panit Group's brand identity and isolated from LiffProvider.
 */
export default function RetailHomePage() {
  return (
    <main className="flex-1 bg-white">
      <LegacyLiffBridge />

      {/* 1. Full-Bleed Main Campaign Hero */}
      <FullBleedHero slides={HOME_FULL_HERO_SLIDES} />

      {/* 2. พิเศษสำหรับคุณ (Asymmetric Poster Bento) */}
      <SpecialForYouSection data={SPECIAL_FOR_YOU_DATA} />

      {/* 3. มีอะไรใหม่ อยากให้ลอง (4-Col Square Product Showcase Carousel) */}
      <NewTryProductsSection products={DEMO_PRODUCTS} />

      {/* 4. โปรดีๆ มีให้ทุกวัน + ลดอย่างแรง (Dual Side-by-Side Promo Columns) */}
      <DailyAndHotDealsSection />

      {/* 5. สมาชิก TJ Member (Asymmetric Member Perks Bento -> /miniapp) */}
      <TjMemberShowcaseSection data={TJ_MEMBER_BENTO} />

      {/* 6. กิจกรรม (Full-Width Community Activity Banner) */}
      <ActivityBannerSection slides={ACTIVITY_BANNER_SLIDES} />

      {/* 7. ไฮไลต์ (3-Column News & Service Highlights) */}
      <HighlightsSection items={HOME_HIGHLIGHTS} />

      {/* 8. ค้นหาสาขาเตือนใจใกล้ฉัน (Links to Live Mapbox Branch Locator) */}
      <BranchDiscoverySection />

      {/* 9. Clean Brand Services Strip + Transparent DEMO Notice above Footer */}
      <section
        aria-label="บริการของเตือนใจพาณิชย์"
        className="bg-[#FAFDFB] border-t border-[#E6EFE9] py-6"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-extrabold text-[#1D3527]">
            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-4 py-2 text-[#027A36] hover:bg-[#D8F2E2] transition"
            >
              <IconCrown className="w-4 h-4" />
              <span>TJ Member</span>
            </a>
            <Link
              href={RETAIL_ROUTES.PROMOTIONS}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F2] px-4 py-2 text-[#C81622] hover:bg-[#FFE2E5] transition"
            >
              <IconTag className="w-4 h-4" />
              <span>โปรดีๆ มีให้ทุกวัน</span>
            </Link>
            <Link
              href={RETAIL_ROUTES.BRANCHES}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE6E0] px-4 py-2 text-[#0C2918] hover:border-[#04A148] transition"
            >
              <IconPin className="w-4 h-4 text-[#027A36]" />
              <span>{TUENJAI_COMPANY_INFO.branchCount} สาขา ทั่วภาคใต้</span>
            </Link>
            <a
              href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE6E0] px-4 py-2 text-[#0C2918] hover:border-[#04A148] transition"
            >
              <IconPhone className="w-4 h-4 text-[#027A36]" />
              <span>Call Center {TUENJAI_COMPANY_INFO.callCenterPhone}</span>
            </a>
          </div>

          <p className="text-center text-[11px] text-[#687E71]">
            *ภาพแคมเปญ สินค้า และราคาโปรโมชั่นที่แสดงเป็นข้อมูลตัวอย่าง (DEMO) ยังไม่เปิดจำหน่ายออนไลน์ — เลือกซื้อสินค้าจริงได้ที่สาขาเตือนใจทุกสาขา
          </p>
        </div>
      </section>
    </main>
  );
}
