import type { Metadata } from 'next';
import PromotionsPageView from '@/features/retail/promotions/PromotionsPageView';
import { DEMO_PRODUCTS } from '@/data/retail/products';
import { RETAIL_PROMOTIONS } from '@/data/retail/promotions';

export const metadata: Metadata = {
  title: 'โปรโมชั่นแรง & ดีลสินค้าสุดคุ้ม',
  description:
    'รวมโปรโมชั่นประจำเดือน ดีลสินค้าลดราคา และสิทธิพิเศษสำหรับสมาชิก TJ Member ทุกสาขาเตือนใจพาณิชย์',
};

export default function PromotionsPage() {
  const dealProducts = DEMO_PRODUCTS.filter((item) => item.tags.includes('hot-deal'));
  return <PromotionsPageView promotions={RETAIL_PROMOTIONS} dealProducts={dealProducts} />;
}
