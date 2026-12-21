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
import {
  ACTIVITY_BANNER_SLIDES,
  HOME_FULL_HERO_SLIDES,
  SPECIAL_FOR_YOU_DATA,
  TJ_MEMBER_BENTO,
} from '@/data/retail/homeShowcase';
import { CATALOG_20_PRODUCTS } from '@/data/retail/products20Catalog';

export const metadata: Metadata = {
  title: 'เตือนใจพาณิชย์ · แคมเปญคุ้มค่า สินค้าคัดสรร & สิทธิพิเศษ TJ Member',
  description:
    'เว็บไซต์หลัก เตือนใจพาณิชย์กรุ๊ป ครบดี ถูกดี คู่ชุมชน ชมแคมเปญเด่นประจำสัปดาห์ ดีลหั่นราคา แคตตาล็อกสินค้าคัดสรร โครงการเพื่อชุมชน สิทธิพิเศษคลับสมาชิก TJ Member และค้นหา 36 สาขาทั่วภาคใต้',
};

/**
 * Flagship Modern Thai Retail Homepage (`/`).
 *
 * Rich alternating section cadence with animated hero & activity carousels,
 * live promo ticker, quick category dock, clickable mixed-price catalog showcase,
 * and deep-emerald TJ Member VIP showcase — isolated from LiffProvider.
 */
export default function RetailHomePage() {
  return (
    <RetailHomeCmsProvider>
      <main id="top" className="flex-1 bg-white">
        <LegacyLiffBridge />

        {/* 1. Animated Full-Bleed Main Campaign Hero */}
        <FullBleedHero slides={HOME_FULL_HERO_SLIDES} />

        {/* 2. Live Retail Promo Ticker (with accessible Pause/Play control) */}
        <PromoTickerBar />

        {/* 3. Quick Category & Shopping Shortcut Dock */}
        <QuickCategoryDock />

        {/* 4. พิเศษสำหรับคุณ (Asymmetric Poster Bento on Emerald Mist) */}
        <SpecialForYouSection data={SPECIAL_FOR_YOU_DATA} />

        {/* 5. มีอะไรใหม่ อยากให้ลอง (Clickable Mixed-Price Products -> /products/[slug]) */}
        <NewTryProductsSection products={CATALOG_20_PRODUCTS.slice(0, 12)} />

        {/* 6. โปรดีๆ มีให้ทุกวัน + ลดอย่างแรง (Dual Tinted Promo Panels) */}
        <DailyAndHotDealsSection />

        {/* 7. สมาชิก TJ Member (Deep Emerald VIP Showcase -> /miniapp) */}
        <TjMemberShowcaseSection data={TJ_MEMBER_BENTO} />

        {/* 8. กิจกรรม (Animated Multi-Slide Community Activity Carousel) */}
        <ActivityBannerSection slides={ACTIVITY_BANNER_SLIDES} />
      </main>
    </RetailHomeCmsProvider>
  );
}
