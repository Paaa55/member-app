import { RetailPromotion } from '@/types/retail';

/**
 * Decoupled Retail Promotions Mock Data.
 * Completely separate from `src/data/memberCatalog.ts` (member system data).
 * Ready to be swapped for `GET /api/promotions` in Phase 2.
 */
export const RETAIL_PROMOTIONS: RetailPromotion[] = [
  {
    id: 'RTL-PROMO-01',
    slug: 'community-value-festival-40',
    title: 'เทศกาลลดแรงคู่ชุมชน สินค้าจำเป็นลดสูงสุด 40%',
    summary:
      'คัดสรรสินค้าอุปโภคบริโภค ข้าวสาร น้ำมันพืช และของใช้ในบ้านราคาพิเศษตลอดเดือน เพื่อช่วยประหยัดค่าครองชีพให้ทุกครอบครัว',
    badge: 'โปรเด่นประจำเดือน',
    category: 'savings',
    categoryLabel: 'สินค้าราคาพิเศษ',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    periodLabel: '1 - 31 ธ.ค. 2569',
    image: '/images/promos/promo-2.svg',
    imageAlt: 'โปรโมชั่นเทศกาลลดแรงคู่ชุมชน ลดสูงสุด 40%',
    highlights: [
      'ร่วมรายการสินค้าอุปโภคบริโภคและของใช้ในบ้านกว่า 200 รายการ',
      'ใช้สิทธิ์ได้ทุกสาขาเตือนใจพาณิชย์ทั่วภาคใต้',
      'สมาชิก TJ Member สะสมคะแนนเพิ่มได้ตามเงื่อนไข',
    ],
    featured: true,
    memberOnly: false,
  },
  {
    id: 'RTL-PROMO-02',
    slug: 'friday-double-points-member',
    title: 'ช้อปทุกวันศุกร์ สมาชิก TJ Member รับแต้มคูณ 2 เท่า',
    summary:
      'เพียงแสดงบาร์โค้ดบัตรสมาชิกที่จุดชำระเงินทุกวันศุกร์ เมื่อช้อปครบ 300 บาทขึ้นไป รับคะแนนสะสมคูณ 2 ทันที',
    badge: 'เฉพาะสมาชิก',
    category: 'member',
    categoryLabel: 'สิทธิพิเศษสมาชิก',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    periodLabel: 'วันนี้ - 31 ธ.ค. 2569',
    image: '/images/promos/promo-1.svg',
    imageAlt: 'โปรโมชั่นช้อปทุกวันศุกร์ รับแต้มคูณ 2 เท่า',
    highlights: [
      'ยอดซื้อครบ 300 บาทขึ้นไปต่อใบเสร็จ',
      'คะแนนโบนัสเข้าบัญชีสมาชิกอัตโนมัติหลังชำระเงิน',
      'ร่วมรายการทุกสาขาในเครือเตือนใจพาณิชย์',
    ],
    featured: true,
    memberOnly: true,
  },
  {
    id: 'RTL-PROMO-03',
    slug: 'birthday-month-special-gift',
    title: 'สุขสันต์เดือนเกิด รับส่วนลด 100 บาท พร้อมกาแฟฟรี 1 แก้ว',
    summary:
      'เตือนใจร่วมฉลองเดือนเกิดสมาชิก มอบส่วนลดท้ายบิล 100 บาท เมื่อช้อปครบ 600 บาท พร้อมเครื่องดื่มมุมกาแฟฟรี 1 แก้ว',
    badge: 'สิทธิพิเศษเดือนเกิด',
    category: 'member',
    categoryLabel: 'สิทธิพิเศษสมาชิก',
    periodLabel: 'ตลอดเดือนเกิดของสมาชิก',
    image: '/images/promos/promo-3.svg',
    imageAlt: 'สิทธิพิเศษเดือนเกิดสมาชิกเตือนใจ รับส่วนลด 100 บาท',
    highlights: [
      'กดรับคูปองผ่านระบบ TJ Member หรือแสดงบัตรสมาชิกที่แคชเชียร์',
      'ใช้สิทธิ์ได้ 1 ครั้งภายในเดือนเกิดของสมาชิก',
      'เฉพาะสมาชิกที่ระบุวันเกิดในระบบแล้ว',
    ],
    featured: true,
    memberOnly: true,
  },
  {
    id: 'RTL-PROMO-04',
    slug: 'home-essentials-bundle-value',
    title: 'แพ็กสุดคุ้มของใช้ในครัวเรือน ซื้อคู่ประหยัดกว่า',
    summary:
      'จับคู่ผลิตภัณฑ์ทำความสะอาดและของใช้ประจำบ้านราคาพิเศษ คุ้มค่าสำหรับทั้งครอบครัวและร้านค้าในชุมชน',
    badge: 'ซื้อคู่สุดคุ้ม',
    category: 'savings',
    categoryLabel: 'สินค้าราคาพิเศษ',
    startDate: '2026-12-05',
    endDate: '2027-01-15',
    periodLabel: '5 ธ.ค. 2569 - 15 ม.ค. 2570',
    image: '/images/retail/promo-essentials.svg',
    imageAlt: 'โปรโมชั่นแพ็กสุดคุ้มของใช้ในครัวเรือน',
    highlights: [
      'จับคู่สินค้าทำความสะอาดและของใช้ประจำบ้านราคาประหยัด',
      'ตรวจสอบสินค้าที่ร่วมรายการได้ ณ จุดจำหน่ายทุกสาขา',
    ],
    memberOnly: false,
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
    startDate: '2026-12-10',
    endDate: '2027-01-10',
    periodLabel: '10 ธ.ค. 2569 - 10 ม.ค. 2570',
    image: '/images/retail/promo-festival.svg',
    imageAlt: 'แคมเปญชุดของขวัญและกระเช้าเทศกาลส่งท้ายปี',
    highlights: [
      'มีหลายระดับราคาให้เลือกตามความเหมาะสม',
      'สอบถามการสั่งจองล่วงหน้าได้ที่สาขาใกล้บ้านหรือ Call Center',
    ],
    memberOnly: false,
  },
];
