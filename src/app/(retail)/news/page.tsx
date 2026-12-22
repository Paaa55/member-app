import type { Metadata } from 'next';
import NewsPageView from '@/features/retail/news/NewsPageView';

export const metadata: Metadata = {
  title: 'ข่าวสารและกิจกรรม',
  description:
    'ติดตามข่าวประชาสัมพันธ์ กิจกรรมหน้าร้าน และโครงการเพื่อชุมชนจากบริษัท เตือนใจพาณิชย์กรุ๊ป จำกัด',
};

export default function NewsPage() {
  return <NewsPageView />;
}
