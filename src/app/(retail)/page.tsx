import type { Metadata } from 'next';
import LegacyLiffBridge from '@/components/retail/LegacyLiffBridge';
import HeroBanner from '@/features/retail/home/HeroBanner';
import FeaturedPromotionsSection from '@/features/retail/home/FeaturedPromotionsSection';
import NewsActivitiesSection from '@/features/retail/home/NewsActivitiesSection';
import BranchDiscoverySection from '@/features/retail/home/BranchDiscoverySection';
import MemberPromoSection from '@/features/retail/home/MemberPromoSection';
import CorporateAboutSection from '@/features/retail/home/CorporateAboutSection';
import { RETAIL_HERO_SLIDES } from '@/data/retail/heroSlides';
import { RETAIL_PROMOTIONS } from '@/data/retail/promotions';
import { RETAIL_NEWS_ARTICLES } from '@/data/retail/news';

export const metadata: Metadata = {
  title: 'เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน | Tuenjai Panit Group',
  description:
    'เตือนใจพาณิชย์กรุ๊ป ครบดี ถูกดี คู่ชุมชน ชมโปรโมชั่น ข่าวสารกิจกรรม ค้นหา 36 สาขาทั่วภาคใต้ และเข้าใช้งานบัตรสมาชิกดิจิทัล TJ Member',
};

/**
 * Public Retail Website Homepage (`/`).
 *
 * Intentionally isolated from LiffProvider (no LIFF initialization and no forced LINE login).
 * Keeps `<LegacyLiffBridge />` solely to forward genuine LINE in-app launches or OAuth callbacks
 * while the production LINE Endpoint URL remains `/`.
 */
export default function RetailHomePage() {
  const featuredPromotions = RETAIL_PROMOTIONS.filter((item) => item.featured);
  const homepagePromotions =
    featuredPromotions.length >= 3 ? featuredPromotions : RETAIL_PROMOTIONS.slice(0, 3);

  return (
    <main className="flex-1">
      <LegacyLiffBridge />
      <HeroBanner slides={RETAIL_HERO_SLIDES} />
      <FeaturedPromotionsSection promotions={homepagePromotions} />
      <NewsActivitiesSection articles={RETAIL_NEWS_ARTICLES} />
      <BranchDiscoverySection />
      <MemberPromoSection />
      <CorporateAboutSection />
    </main>
  );
}
