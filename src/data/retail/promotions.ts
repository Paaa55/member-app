import { Promotion } from '@/types/retail';

/**
 * Decoupled DEMO Retail Promotions Catalog.
 * Completely isolated from `src/data/memberCatalog.ts` (member system data).
 * Ready to be swapped for `GET /api/promotions` in Phase 2.
 */
export const RETAIL_PROMOTIONS: Promotion[] = [
  {
    id: 'RTL-PROMO-01',
    slug: 'community-value-festival-40',
    title: 'เทศกาลลดแรงคู่ชุมชน สินค้าจำเป็นราคาประหยัด',
    summary:
      'คัดสรรสินค้าอุปโภคบริโภค ข้าวสาร น้ำมันพืช และของใช้ในบ้านราคาพิเศษ (ข้อมูลตัวอย่างแคมเปญ) เพื่อช่วยประหยัดค่าครองชีพให้ทุกครอบครัว',
    badge: 'โปรเด่นประจำเดือน',
    category: 'hot-deal',
    categoryLabel: 'โปรโมชั่นแรง',
    periodLabel: 'แคมเปญตัวอย่าง',
    image: '/images/promos/promo-2.svg',
    imageAlt: 'โปรโมชั่นเทศกาลลดแรงคู่ชุมชน',
    highlights: [
      'รวมสินค้าอุปโภคบริโภคและของใช้ประจำบ้านราคาพิเศษ',
      'ตรวจสอบรายการสินค้าที่ร่วมรายการได้ที่สาขาเตือนใจทุกสาขา',
      'สมาชิก TJ Member สะสมคะแนนเพิ่มได้ตามเงื่อนไข',
    ],
    featured: true,
    memberOnly: false,
    isDemo: true,
  },
  {
    id: 'RTL-PROMO-02',
    slug: 'friday-double-points-member',
    title: 'ช้อปทุกวันศุกร์ สมาชิก TJ Member รับแต้มคูณ 2 เท่า',
    summary:
      'แสดงบาร์โค้ดบัตรสมาชิกที่จุดชำระเงินทุกวันศุกร์ เพื่อรับคะแนนสะสมพิเศษคูณ 2 สำหรับสมาชิกเตือนใจพาณิชย์',
    badge: 'เฉพาะสมาชิก',
    category: 'member',
    categoryLabel: 'สิทธิพิเศษสมาชิก',
    periodLabel: 'สิทธิพิเศษตัวอย่าง',
    image: '/images/promos/promo-1.svg',
    imageAlt: 'โปรโมชั่นช้อปทุกวันศุกร์ รับแต้มคูณ 2 เท่า',
    highlights: [
      'เปิดบาร์โค้ดบัตรสมาชิกผ่าน TJ Member ก่อนชำระเงิน',
      'คะแนนพิเศษเข้าบัญชีอัตโนมัติตามเงื่อนไขรายการ',
      'ร่วมรายการทุกสาขาในเครือเตือนใจพาณิชย์',
    ],
    featured: true,
    memberOnly: true,
    isDemo: true,
  },
  {
    id: 'RTL-PROMO-03',
    slug: 'birthday-month-special-gift',
    title: 'สุขสันต์เดือนเกิดสมาชิก รับส่วนลดและเครื่องดื่มพิเศษ',
    summary:
      'เตือนใจร่วมฉลองเดือนเกิดสมาชิก มอบสิทธิพิเศษคูปองส่วนลดท้ายบิลและเครื่องดื่มมุมกาแฟตามเงื่อนไขสมาชิก',
    badge: 'สิทธิพิเศษเดือนเกิด',
    category: 'member',
    categoryLabel: 'สิทธิพิเศษสมาชิก',
    periodLabel: 'ตลอดเดือนเกิดของสมาชิก',
    image: '/images/promos/promo-3.svg',
    imageAlt: 'สิทธิพิเศษเดือนเกิดสมาชิกเตือนใจ',
    highlights: [
      'ตรวจสอบสิทธิ์และเปิดคูปองผ่านระบบ TJ Member',
      'เฉพาะสมาชิกที่ระบุวันเกิดในระบบแล้วเท่านั้น',
    ],
    featured: true,
    memberOnly: true,
    isDemo: true,
  },
  {
    id: 'RTL-PROMO-04',
    slug: 'home-essentials-bundle-value',
    title: 'แพ็กสุดคุ้มของใช้ในครัวเรือน ซื้อคู่ประหยัดกว่า',
    summary:
      'จับคู่ผลิตภัณฑ์ทำความสะอาด ซักล้าง และของใช้ประจำบ้านราคาพิเศษ คุ้มค่าสำหรับทั้งครอบครัวและร้านค้าในชุมชน',
    badge: 'ซื้อคู่สุดคุ้ม',
    category: 'savings',
    categoryLabel: 'แพ็กประหยัด',
    periodLabel: 'แคมเปญตัวอย่าง',
    image: '/images/retail/promo-essentials.svg',
    imageAlt: 'โปรโมชั่นแพ็กสุดคุ้มของใช้ในครัวเรือน',
    highlights: [
      'จับคู่สินค้าทำความสะอาดและของใช้ประจำบ้านราคาประหยัด',
      'ตรวจสอบสินค้าที่ร่วมรายการได้ ณ จุดจำหน่ายทุกสาขา',
    ],
    memberOnly: false,
    isDemo: true,
  },
  {
    id: 'RTL-PROMO-05',
    slug: 'year-end-festival-baskets',
    title: 'ต้อนรับเทศกาลส่งท้ายปี ชุดของขวัญและกระเช้าคัดสรร',
    summary:
      'ชุดของขวัญและกระเช้าสินค้าคุณภาพราคาจับต้องได้ พร้อมบริการจัดชุดสำหรับมอบให้ครอบครัวและคู่ค้าในชุมชน',
    badge: 'เทศกาลพิเศษ',
    category: 'seasonal',
    categoryLabel: 'แคมเปญตามฤดูกาล',
    periodLabel: 'แคมเปญตัวอย่างตามฤดูกาล',
    image: '/images/retail/promo-festival.svg',
    imageAlt: 'แคมเปญชุดของขวัญและกระเช้าเทศกาลส่งท้ายปี',
    highlights: [
      'มีหลายระดับราคาให้เลือกตามความเหมาะสม',
      'สอบถามการสั่งจองล่วงหน้าได้ที่สาขาใกล้บ้านหรือ Call Center',
    ],
    memberOnly: false,
    isDemo: true,
  },
];
