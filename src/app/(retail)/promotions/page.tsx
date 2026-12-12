import type { Metadata } from 'next';
import PromotionsPageView from '@/features/retail/promotions/PromotionsPageView';
import { RETAIL_PROMOTIONS } from '@/data/retail/promotions';

export const metadata: Metadata = {
  title: 'โปรโมชั่นและสิทธิพิเศษ',
  description:
    'รวมโปรโมชั่นประจำเดือน สินค้าราคาพิเศษ และสิทธิประโยชน์สำหรับสมาชิก TJ Member ทุกสาขาเตือนใจพาณิชย์',
};

export default function PromotionsPage() {
  return <PromotionsPageView promotions={RETAIL_PROMOTIONS} />;
}
