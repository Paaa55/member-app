import type { Metadata } from 'next';
import LegacyLiffBridge from '@/components/retail/LegacyLiffBridge';
import { RetailHomeCmsProvider } from '@/features/retail/home/RetailHomeCmsProvider';
import FullBleedHero from '@/features/retail/home/FullBleedHero';
import PromoTickerBar from '@/features/retail/home/PromoTickerBar';
import QuickCategoryDock from '@/features/retail/home/QuickCategoryDock';
import SpecialForYouSection from '@/features/retail/home/SpecialForYouSection';
import NewTryProductsSection from '@/features/retail/home/NewTryProductsSection';
import DailyAndHotDealsSection from '@/features/retail/home/DailyAndHotDealsSection';
import TjMemberShowcaseSection from '@/features/retail/home/TjMemberShowcaseSection';
import ActivityBannerSection from '@/features/retail/home/ActivityBannerSection';
import { CATALOG_20_PRODUCTS } from '@/data/retail/products20Catalog';

export const metadata: Metadata = {
  title: 'เตือนใจพาณิชย์ · แคมเปญคุ้มค่า สินค้าคัดสรร & สิทธิพิเศษ TJ Member',
  description:
    'เว็บไซต์หลัก เตือนใจพาณิชย์กรุ๊ป ครบดี ถูกดี คู่ชุมชน ชมแคมเปญเด่นประจำสัปดาห์ ดีลหั่นราคา แคตตาล็อกสินค้าคัดสรร โครงการเพื่อชุมชน สิทธิพิเศษคลับสมาชิก TJ Member และค้นหา 36 สาขาทั่วภาคใต้',
};

/**
 * Flagship Modern Thai Retail Homepage (`/`).
 *
 * All non-product editorial & campaign zones load live CMS data from member-api
 * via RetailHomeCmsProvider / FullBleedHero with zero default mock fallbacks.
 */
export default function RetailHomePage() {
  return (
    <RetailHomeCmsProvider>
      <main id="top" className="flex-1 bg-white">
        <h1 className="sr-only">
          เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน โปรโมชั่น สินค้าแนะนำ กิจกรรม และสมาชิก TJ Member
        </h1>
        <LegacyLiffBridge />

        {/* 1. Animated Full-Bleed Main Campaign Hero (CMS: banners / HERO) */}
        <FullBleedHero />

        {/* 2. Live Retail Promo Ticker (CMS: retail-blocks / TICKER) */}
        <PromoTickerBar />

        {/* 3. Quick Category & Shopping Shortcut Dock */}
        <QuickCategoryDock />

        {/* 4. แคมเปญเด่น ประจำสัปดาห์ (CMS: retail-blocks / WEEKLY_CAMPAIGN) */}
        <SpecialForYouSection />

        {/* 5. มีอะไรใหม่ อยากให้ลอง (Product Catalog - kept intact) */}
        <NewTryProductsSection products={CATALOG_20_PRODUCTS.slice(0, 12)} />

        {/* 6. ช้อปประหยัดคู่บ้าน + ดีลหั่นราคา (CMS: retail-blocks / DAILY_DEALS & HOT_DROP) */}
        <DailyAndHotDealsSection />

        {/* 7. สิทธิพิเศษ คลับสมาชิก TJ Member (CMS: retail-blocks / MEMBER_CLUB) */}
        <TjMemberShowcaseSection />

        {/* 8. กิจกรรมเพื่อชุมชน (CMS: retail-blocks / ACTIVITY_SLIDE) */}
        <ActivityBannerSection />
      </main>
    </RetailHomeCmsProvider>
  );
}
