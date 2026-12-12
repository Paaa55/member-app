import type { Metadata } from 'next';
import ProductsCatalogView from '@/features/retail/products/ProductsCatalogView';

export const metadata: Metadata = {
  title: 'สินค้าทุกอย่าง 20 บาท · แคตตาล็อกตัวอย่าง | เตือนใจพาณิชย์',
  description:
    'แคตตาล็อกตัวอย่างสินค้าร้านทุกอย่าง 20 บาท แบ่งตามหมวดหมู่ เครื่องครัว ของใช้ในบ้าน จัดเก็บ เครื่องเขียน ของใช้ส่วนตัว และอุปกรณ์ช่าง-สวน จากเตือนใจพาณิชย์',
};

export default function ProductsPage() {
  return <ProductsCatalogView />;
}
