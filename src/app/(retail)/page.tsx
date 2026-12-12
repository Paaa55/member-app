import type { Metadata } from 'next';
import LegacyLiffBridge from '@/components/retail/LegacyLiffBridge';
import CampaignHero from '@/features/retail/home/CampaignHero';
import RetailStorefrontCatalogZone from '@/features/retail/home/RetailStorefrontCatalogZone';
import BestSellersSection from '@/features/retail/home/BestSellersSection';
import MemberPromoSection from '@/features/retail/home/MemberPromoSection';
import SeasonalCampaignsSection from '@/features/retail/home/SeasonalCampaignsSection';
import NewsActivitiesSection from '@/features/retail/home/NewsActivitiesSection';
import BranchDiscoverySection from '@/features/retail/home/BranchDiscoverySection';
import { DEMO_HERO_BANNERS, DEMO_SEASONAL_CAMPAIGNS } from '@/data/retail/campaigns';
import { DEMO_PRODUCT_CATEGORIES } from '@/data/retail/categories';
import { DEMO_PRODUCTS } from '@/data/retail/products';
import { RETAIL_PROMOTIONS } from '@/data/retail/promotions';
import { RETAIL_NEWS_ARTICLES } from '@/data/retail/news';

export const metadata: Metadata = {
  title: 'เตือนใจพาณิชย์ · ช้อปคุ้ม โปรโมชั่นแรง & สินค้าแนะนำ | Tuenjai Panit Group',
  description:
    'หน้าร้านค้าปลีก เตือนใจพาณิชย์กรุ๊ป ครบดี ถูกดี คู่ชุมชน ชมโปรโมชั่นแรง สินค้าแนะนำ หมวดหมู่สินค้า แคมเปญพิเศษ ค้นหา 36 สาขาทั่วภาคใต้ และเข้าสู่ระบบสมาชิก TJ Member',
};

/**
 * Promotion-led & Product-led Retail Storefront Homepage (`/`).
 *
 * Priority Information Architecture (Phase 1.1):
 * 1. Retail Header & Shopping Navigation (in RetailLayout)
 * 2. Main Campaign Hero Banner (+ Side Merchandising Slots)
 * 3. Quick Product Category Navigation (DEMO)
 * 4. Hot Promotions / Special Deals (DEMO)
 * 5. Featured Products / New Arrivals (DEMO)
 * 6. Best Sellers / Recommended Products (DEMO)
 * 7. TJ Member Exclusive Offers
 * 8. Seasonal Campaigns (DEMO)
 * 9. News & Activities (Secondary)
 * 10. Branch Discovery
 * 11. Retail Footer (in RetailLayout)
 *
 * Intentionally isolated from LiffProvider (zero LIFF init, zero forced LINE login).
 */
export default function RetailHomePage() {
  const featuredPromotion =
    RETAIL_PROMOTIONS.find((item) => item.featured) ?? RETAIL_PROMOTIONS[0];
  const dealProducts = DEMO_PRODUCTS.filter((item) => item.tags.includes('hot-deal'));
  const bestSellerProducts = DEMO_PRODUCTS.filter((item) =>
    item.tags.includes('best-seller'),
  );

  return (
    <main className="flex-1 bg-white">
      <LegacyLiffBridge />

      {/* 2. Main Campaign Hero Banner */}
      <CampaignHero banners={DEMO_HERO_BANNERS} />

      {/* 3. Quick Product Category Nav + 4. Hot Promotions + 5. Featured / New Arrivals */}
      <RetailStorefrontCatalogZone
        categories={DEMO_PRODUCT_CATEGORIES}
        featuredPromotion={featuredPromotion}
        dealProducts={dealProducts}
        allProducts={DEMO_PRODUCTS}
      />

      {/* 6. Best Sellers / Recommended Products */}
      <BestSellersSection products={bestSellerProducts} />

      {/* 7. TJ Member Exclusive Offers */}
      <MemberPromoSection />

      {/* 8. Seasonal Campaigns */}
      <SeasonalCampaignsSection campaigns={DEMO_SEASONAL_CAMPAIGNS} />

      {/* 9. News & Activities (Secondary) */}
      <NewsActivitiesSection articles={RETAIL_NEWS_ARTICLES} />

      {/* 10. Branch Discovery */}
      <BranchDiscoverySection />
    </main>
  );
}
