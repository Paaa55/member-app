import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { HeroSlide } from '@/types/retail';

/**
 * Multi-banner hero slides for the Retail Website Homepage.
 * Decoupled from UI components so future CMS/API banner management can replace this array directly.
 */
export const RETAIL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-community-retail',
    eyebrow: 'เตือนใจพาณิชย์กรุ๊ป · ครบดี ถูกดี คู่ชุมชน',
    headline: 'ช้อปคุ้มใกล้บ้าน ครบทุกความต้องการของครอบครัว',
    supportingText:
      'เลือกชมโปรโมชั่นประจำเดือน ข่าวสารกิจกรรม และค้นหาสาขาเตือนใจใกล้คุณทั่วภาคใต้ พร้อมสะสมแต้มรับสิทธิพิเศษผ่าน TJ Member',
    primaryCta: {
      label: 'ดูโปรโมชั่นล่าสุด',
      href: RETAIL_ROUTES.PROMOTIONS,
    },
    secondaryCta: {
      label: 'ค้นหาสาขาใกล้ฉัน',
      href: RETAIL_ROUTES.BRANCHES,
    },
    image: '/images/retail/hero-community.svg',
    imageAlt: 'แบนเนอร์เตือนใจพาณิชย์ ครบดี ถูกดี คู่ชุมชน',
    highlightStat: {
      value: '36 สาขา',
      label: 'ครอบคลุม 9 จังหวัดภาคใต้',
    },
  },
  {
    id: 'hero-member-privileges',
    eyebrow: 'สิทธิพิเศษสมาชิก TJ Member',
    headline: 'ทุกยอดช้อปมีค่า 25 บาท รับ 1 แต้ม พร้อมคูปองส่วนลด',
    supportingText:
      'เปิดบัตรสมาชิกดิจิทัลผ่าน LINE MINI App สแกนบาร์โค้ดหน้าร้านได้ทุกสาขา รับคูปองส่วนลดและของขวัญพิเศษในเดือนเกิด',
    primaryCta: {
      label: 'เข้าสู่ TJ Member',
      href: MINIAPP_ROUTES.ENTRY,
    },
    secondaryCta: {
      label: 'ดูโปรโมชั่นสมาชิก',
      href: RETAIL_ROUTES.PROMOTIONS,
    },
    image: '/images/retail/hero-member.svg',
    imageAlt: 'แบนเนอร์สิทธิพิเศษสมาชิก TJ Member สะสมแต้มและคูปอง',
    highlightStat: {
      value: '25฿ = 1 แต้ม',
      label: 'สแกนรับสิทธิ์ได้ทุกสาขา',
    },
  },
  {
    id: 'hero-monthly-savings',
    eyebrow: 'แคมเปญลดแรงประจำเดือน',
    headline: 'เทศกาลสินค้าประหยัดคู่ชุมชน ลดสูงสุด 40%',
    supportingText:
      'คัดสรรสินค้าอุปโภคบริโภคจำเป็นประจำบ้าน มาลดราคาพิเศษตลอดเดือน เพื่อช่วยประหยัดค่าใช้จ่ายให้ทุกครอบครัว',
    primaryCta: {
      label: 'สำรวจโปรโมชั่นทั้งหมด',
      href: RETAIL_ROUTES.PROMOTIONS,
    },
    secondaryCta: {
      label: 'เช็กสาขาที่ร่วมรายการ',
      href: RETAIL_ROUTES.BRANCHES,
    },
    image: '/images/retail/hero-savings.svg',
    imageAlt: 'แบนเนอร์เทศกาลสินค้าประหยัดคู่ชุมชน',
    highlightStat: {
      value: 'สูงสุด 40%',
      label: 'สินค้าอุปโภคบริโภคที่ร่วมรายการ',
    },
  },
];
