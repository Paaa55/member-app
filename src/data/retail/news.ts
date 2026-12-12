import { RetailNewsArticle } from '@/types/retail';

/**
 * Decoupled DEMO Retail News & Activities Data (secondary content destination).
 * Separate from member notifications (`src/data/memberCatalog.ts`).
 */
export const RETAIL_NEWS_ARTICLES: RetailNewsArticle[] = [
  {
    id: 'NEWS-01',
    slug: 'tj-member-digital-card-upgrade',
    title: 'เตือนใจพาณิชย์เปิดตัว TJ Member โฉมใหม่ เชื่อมต่อสะดวกทั้งบน LINE และเว็บ',
    summary:
      'ยกระดับประสบการณ์สมาชิกให้ตรวจสอบคะแนนสะสม เปิดบาร์โค้ดสแกนหน้าร้าน รับคูปองส่วนลด และค้นหาสาขาใกล้ฉันได้รวดเร็วยิ่งขึ้น',
    publishedAt: '2026-12-10',
    publishedLabel: '10 ธ.ค. 2569',
    category: 'announcement',
    categoryLabel: 'ข่าวประชาสัมพันธ์',
    image: '/images/retail/news-member-launch.svg',
    imageAlt: 'ข่าวเปิดตัวระบบสมาชิกดิจิทัล TJ Member โฉมใหม่',
    featured: true,
    readTimeLabel: 'อ่าน 2 นาที',
    isDemo: true,
  },
  {
    id: 'NEWS-02',
    slug: 'southern-branch-locator-map-service',
    title: 'เปิดให้บริการระบบค้นหาสาขาเตือนใจใกล้ฉัน ครอบคลุม 36 สาขา 9 จังหวัดภาคใต้',
    summary:
      'อำนวยความสะดวกลูกค้าด้วยแผนที่สาขาพร้อมเวลาเปิด-ปิด เบอร์ติดต่อ และเส้นทางนำทางไปยังสาขาที่ใกล้ที่สุดแบบเรียลไทม์',
    publishedAt: '2026-12-06',
    publishedLabel: '6 ธ.ค. 2569',
    category: 'announcement',
    categoryLabel: 'ข่าวประชาสัมพันธ์',
    image: '/images/retail/news-branches.svg',
    imageAlt: 'ข่าวเปิดให้บริการระบบค้นหาสาขาเตือนใจใกล้ฉัน 36 สาขา',
    readTimeLabel: 'อ่าน 2 นาที',
    isDemo: true,
  },
  {
    id: 'NEWS-03',
    slug: 'community-value-fair-activity',
    title: 'กิจกรรม “เตือนใจคู่ชุมชน” คาราวานสินค้าประหยัดช่วยลดค่าครองชีพประจำเดือน',
    summary:
      'ชวนครอบครัวในพื้นที่ร่วมช้อปสินค้าอุปโภคบริโภคราคาประหยัด พร้อมกิจกรรมร่วมสนุกและของที่ระลึกสำหรับสมาชิกในหลายพื้นที่',
    publishedAt: '2026-11-28',
    publishedLabel: '28 พ.ย. 2569',
    category: 'activity',
    categoryLabel: 'กิจกรรมหน้าร้าน',
    image: '/images/retail/news-activity.svg',
    imageAlt: 'กิจกรรมเตือนใจคู่ชุมชน คาราวานสินค้าประหยัด',
    readTimeLabel: 'อ่าน 3 นาที',
    isDemo: true,
  },
  {
    id: 'NEWS-04',
    slug: 'green-bag-community-initiative',
    title: 'โครงการชวนพกถุงผ้า รักษ์ชุมชน กับเตือนใจพาณิชย์ทุกสาขา',
    summary:
      'ร่วมลดการใช้ถุงพลาสติกในชีวิตประจำวัน และสนับสนุนสินค้าชุมชนท้องถิ่นเพื่อการเติบโตอย่างยั่งยืนร่วมกับชุมชนภาคใต้',
    publishedAt: '2026-11-18',
    publishedLabel: '18 พ.ย. 2569',
    category: 'community',
    categoryLabel: 'เพื่อชุมชน',
    image: '/images/retail/news-community.svg',
    imageAlt: 'โครงการชวนพกถุงผ้ารักษ์ชุมชน เตือนใจพาณิชย์',
    readTimeLabel: 'อ่าน 2 นาที',
    isDemo: true,
  },
];
