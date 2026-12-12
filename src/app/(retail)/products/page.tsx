import type { Metadata } from 'next';
import ProductsCatalogView from '@/features/retail/products/ProductsCatalogView';

export const metadata: Metadata = {
  title: 'แคตตาล็อกสินค้าเตือนใจ · ครบดี ถูกดี หลากหลายราคา | เตือนใจพาณิชย์',
  description:
    'แคตตาล็อกตัวอย่างสินค้าเตือนใจพาณิชย์ หลากหลายราคาเริ่มต้น ฿20 แบ่งตามหมวดหมู่ เครื่องครัว ของใช้ในบ้าน จัดเก็บ เครื่องเขียน ของใช้ส่วนตัว และอุปกรณ์ช่าง-สวน',
};

export default function ProductsPage() {
  return <ProductsCatalogView />;
}
