import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { Banner, Campaign } from '@/types/retail';

/**
 * DEMO Campaign Hero Banners for the Retail Storefront (`/`).
 * Product-led & promotion-led artwork ready to be replaced by real campaign photography/CMS.
 */
export const DEMO_HERO_BANNERS: Banner[] = [
  {
    id: 'banner-mega-deals',
    eyebrow: 'แคมเปญลดแรงประจำเดือน · DEMO',
    badge: 'ลดสูงสุด 40%',
    headline: 'ช้อปคุ้มทุกวัน สินค้าจำเป็นราคาประหยัดคู่ชุมชน',
    supportingText:
      'รวมดีลสินค้าอุปโภคบริโภค ข้าวสาร น้ำมันพืช ของใช้ในบ้าน และเครื่องครัวราคาพิเศษ พร้อมรับคะแนนสะสม TJ Member ทุกยอดซื้อ',
    offerHighlight: 'ดีลตัวอย่างประจำสัปดาห์ · ทุกสาขาภาคใต้',
    periodLabel: 'แคมเปญตัวอย่าง',
    primaryCta: {
      label: 'ดูโปรโมชั่นทั้งหมด',
      href: RETAIL_ROUTES.PROMOTIONS,
    },
    secondaryCta: {
      label: 'ดูสินค้าแนะนำ',
      href: '/#featured-products',
    },
    desktopImage: '/images/retail/campaigns/hero-mega-deals.svg',
    imageAlt: 'แคมเปญสินค้าจำเป็นราคาประหยัดคู่ชุมชน ลดสูงสุด 40%',
    theme: 'green',
    isDemo: true,
  },
  {
    id: 'banner-member-x2',
    eyebrow: 'สิทธิพิเศษเฉพาะสมาชิก TJ Member · DEMO',
    badge: 'แต้มคูณ 2 เท่า',
    headline: 'ช้อปวันศุกร์สุดคุ้ม รับคะแนน x2 พร้อมคูปองส่วนลดหน้าร้าน',
    supportingText:
      'เปิดบัตรสมาชิกดิจิทัลผ่าน LINE MINI App สแกนบาร์โค้ดสะสมแต้ม 25 บาท = 1 แต้ม และกดใช้คูปองส่วนลดได้ทันทีทุกสาขา',
    offerHighlight: '25฿ = 1 แต้ม · คูปองวันเกิด 100฿',
    periodLabel: 'สิทธิประโยชน์สมาชิก',
    primaryCta: {
      label: 'เข้าสู่ TJ Member',
      href: MINIAPP_ROUTES.ENTRY,
    },
    secondaryCta: {
      label: 'ดูโปรสมาชิก',
      href: RETAIL_ROUTES.PROMOTIONS,
    },
    desktopImage: '/images/retail/campaigns/hero-member-deals.svg',
    imageAlt: 'แคมเปญสิทธิพิเศษสมาชิก TJ Member รับแต้มคูณ 2 เท่า',
    theme: 'dark-green',
    isDemo: true,
  },
  {
    id: 'banner-home-festival',
    eyebrow: 'แคมเปญของใช้ในบ้าน & เทศกาล · DEMO',
    badge: 'แพ็กคู่สุดคุ้ม',
    headline: 'จัดบ้านรับเทศกาล สินค้าครัวเรือนและชุดของขวัญราคาจับต้องได้',
    supportingText:
      'คัดสรรสินค้าจัดเก็บ ของใช้ประจำบ้าน และชุดกระเช้าของขวัญสำหรับทุกครอบครัว พร้อมตรวจเช็กสาขาใกล้บ้านคุณได้ทันที',
    offerHighlight: 'ชุดของขวัญ & ของใช้ในบ้าน',
    periodLabel: 'แคมเปญตัวอย่างตามฤดูกาล',
    primaryCta: {
      label: 'สำรวจแคมเปญโปรโมชั่น',
      href: RETAIL_ROUTES.PROMOTIONS,
    },
    secondaryCta: {
      label: 'ค้นหาสาขาใกล้ฉัน',
      href: RETAIL_ROUTES.BRANCHES,
    },
    desktopImage: '/images/retail/campaigns/hero-home-festival.svg',
    imageAlt: 'แคมเปญของใช้ในบ้านและชุดของขวัญเทศกาลเตือนใจ',
    theme: 'red',
    isDemo: true,
  },
];

/**
 * DEMO Seasonal Campaigns for Section 8 of the Retail Storefront.
 */
export const DEMO_SEASONAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp-year-end-gifts',
    slug: 'year-end-gift-hampers',
    eyebrow: 'แคมเปญเทศกาล · DEMO',
    title: 'กระเช้าและชุดของขวัญส่งสุข',
    subtitle: 'คัดสรรสินค้าคุณภาพหลากหลายช่วงราคา สำหรับมอบให้ครอบครัวและคู่ค้าในชุมชน',
    periodLabel: 'แคมเปญตัวอย่างตามฤดูกาล',
    badge: 'เทศกาลส่งท้ายปี',
    image: '/images/retail/promo-festival.svg',
    imageAlt: 'แคมเปญกระเช้าและชุดของขวัญส่งสุข',
    ctaLabel: 'ดูรายละเอียดแคมเปญ',
    ctaHref: RETAIL_ROUTES.PROMOTIONS,
    tone: 'red',
    isDemo: true,
  },
  {
    id: 'cmp-home-essentials',
    slug: 'home-essentials-twin-pack',
    eyebrow: 'คุ้มค่าทุกบ้าน · DEMO',
    title: 'คาราวานของใช้ประจำบ้าน แพ็กคู่สุดคุ้ม',
    subtitle: 'ซักล้าง ทำความสะอาด และเครื่องครัวจำเป็นประจำบ้าน ประหยัดมากขึ้นเมื่อซื้อแพ็กคู่',
    periodLabel: 'แคมเปญตัวอย่างประจำเดือน',
    badge: 'ซื้อคู่ประหยัดกว่า',
    image: '/images/retail/promo-essentials.svg',
    imageAlt: 'แคมเปญคาราวานของใช้ประจำบ้านแพ็กคู่สุดคุ้ม',
    ctaLabel: 'ดูโปรโมชั่นสินค้า',
    ctaHref: RETAIL_ROUTES.PROMOTIONS,
    tone: 'green',
    isDemo: true,
  },
  {
    id: 'cmp-member-friday',
    slug: 'friday-double-points',
    eyebrow: 'เฉพาะสมาชิก TJ Member · DEMO',
    title: 'ทุกวันศุกร์ รับคะแนนสะสม x2 เท่า',
    subtitle: 'แสดงบาร์โค้ดบัตรสมาชิกที่เคาน์เตอร์ชำระเงิน รับแต้มพิเศษอัตโนมัติทุกสาขา',
    periodLabel: 'สิทธิพิเศษสมาชิก',
    badge: 'แต้ม x2',
    image: '/images/promos/promo-1.svg',
    imageAlt: 'แคมเปญวันศุกร์รับคะแนนสะสมคูณ 2 เท่า',
    ctaLabel: 'เปิดบัตร TJ Member',
    ctaHref: MINIAPP_ROUTES.ENTRY,
    tone: 'amber',
    isDemo: true,
  },
];
