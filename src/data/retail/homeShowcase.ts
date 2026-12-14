import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';

export interface HomeBannerSlide {
  id: string;
  image: string;
  imageAlt: string;
  href: string;
  title: string;
  isDemo: boolean;
}

export interface SpecialForYouData {
  leftPoster: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
    isDemo: boolean;
  };
  rightTopBanner: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
    isDemo: boolean;
  };
  rightMiniDeals: {
    id: string;
    title: string;
    subtitle: string;
    priceNote: string;
    image: string;
    imageAlt: string;
    href: string;
    isDemo: boolean;
  }[];
}

export interface MemberBentoData {
  leftMain: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
  };
  rightTop: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
  };
  rightBottom: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
  };
}

export interface ActivityBannerSlide {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  href: string;
  isDemo: boolean;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  href: string;
  isExternalMiniApp?: boolean;
}

export const HOME_FULL_HERO_SLIDES: HomeBannerSlide[] = [
  {
    id: 'full-hero-1',
    image: '/images/retail/posters/hero-banner-1.svg',
    imageAlt: 'เตือนใจเติมสุข ครบดี ถูกดี ทุกวัน โปรโมชั่นลดแรงสูงสุด 40%',
    href: RETAIL_ROUTES.PROMOTIONS,
    title: 'เตือนใจเติมสุข ครบดี ถูกดี ทุกวัน!',
    isDemo: true,
  },
  {
    id: 'full-hero-2',
    image: '/images/retail/posters/hero-banner-2.svg',
    imageAlt: 'ช้อปทุกวันศุกร์ สมาชิก TJ Member รับแต้มคูณ 2 เท่า',
    href: MINIAPP_ROUTES.ENTRY,
    title: 'ช้อปทุกวันศุกร์ สมาชิก TJ Member รับแต้ม x2 เท่า',
    isDemo: true,
  },
];

export const SPECIAL_FOR_YOU_DATA: SpecialForYouData = {
  leftPoster: {
    id: 'sp-left-rewards',
    title: 'แลกคุ้ม! คูปองส่วนลดและของรางวัลสมาชิก',
    subtitle: 'ใช้คะแนน TJ Member แลกรับส่วนลดท้ายบิลทันที',
    image: '/images/retail/posters/special-left.svg',
    imageAlt: 'แลกคุ้ม คูปองส่วนลดและของรางวัลสมาชิก TJ Member',
    href: MINIAPP_ROUTES.ENTRY,
    isDemo: true,
  },
  rightTopBanner: {
    id: 'sp-right-home',
    title: 'ยิ่งช้อป ยิ่งลด ของใช้จำเป็นคู่บ้าน',
    subtitle: 'แพ็กคู่สุดคุ้ม ซักล้าง ทำความสะอาด และเครื่องครัว',
    image: '/images/retail/posters/special-top.svg',
    imageAlt: 'ยิ่งช้อป ยิ่งลด ของใช้จำเป็นคู่บ้าน',
    href: RETAIL_ROUTES.PROMOTIONS,
    isDemo: true,
  },
  rightMiniDeals: [
    {
      id: 'sp-mini-1',
      title: 'ผงซักฟอกสูตรเข้มข้น 2,700 ก.',
      subtitle: 'ราคาโปรตัวอย่าง 159฿ (ปกติ 215฿)',
      priceNote: 'ลด 26%',
      image: '/images/retail/products/prod-detergent.svg',
      imageAlt: 'ตัวอย่างสินค้า ผงซักฟอกสูตรเข้มข้น 2,700 กรัม',
      href: RETAIL_ROUTES.PROMOTIONS,
      isDemo: true,
    },
    {
      id: 'sp-mini-2',
      title: 'น้ำมันพืชปรุงอาหาร แพ็กคู่ 1 ลิตร',
      subtitle: 'ราคาโปรตัวอย่าง 89฿ (ปกติ 118฿)',
      priceNote: 'ลด 25%',
      image: '/images/retail/products/prod-oil.svg',
      imageAlt: 'ตัวอย่างสินค้า น้ำมันพืชปรุงอาหาร แพ็กคู่ 1 ลิตร',
      href: RETAIL_ROUTES.PROMOTIONS,
      isDemo: true,
    },
  ],
};

export const DAILY_AND_HOT_DEALS = {
  daily: {
    title: 'สินค้าคู่บ้านราคาคุ้มค่า อัปเดตตลอดเดือน',
    subtitle: 'นมสด เครื่องดื่ม ขนม และของกินประจำบ้านราคาสบายกระเป๋า (DEMO)',
    image: '/images/retail/posters/daily-deals.svg',
    imageAlt: 'สินค้าคู่บ้านราคาคุ้มค่าจากเตือนใจพาณิชย์',
    href: RETAIL_ROUTES.PROMOTIONS,
  },
  hotDrop: {
    title: 'หั่นราคาสุดคุ้ม! ข้าวหอมมะลิ 5 กก. และของใช้จำเป็น',
    subtitle: 'ราคาพิเศษ 189฿ จากปกติ 245฿ · ประหยัด 23% (DEMO)',
    image: '/images/retail/posters/hot-drop.svg',
    imageAlt: 'ดีลหั่นราคา ข้าวหอมมะลิ 5 กก. ราคาพิเศษ 189 บาท',
    href: RETAIL_ROUTES.PROMOTIONS,
  },
};

export const TJ_MEMBER_BENTO: MemberBentoData = {
  leftMain: {
    title: 'สะสมคะแนนทุกยอดช้อป 25 บาท = 1 แต้ม',
    subtitle: 'เปิดบาร์โค้ดสแกนหน้าร้านผ่าน LINE MINI App ได้ทุกสาขา',
    image: '/images/retail/posters/member-main.svg',
    imageAlt: 'สมาชิก TJ Member สะสมคะแนน 25 บาท เท่ากับ 1 แต้ม',
    href: MINIAPP_ROUTES.ENTRY,
  },
  rightTop: {
    title: 'ช้อปวันศุกร์ รับแต้มคูณ 2 เท่า!',
    subtitle: 'สิทธิพิเศษเฉพาะสมาชิกเตือนใจพาณิชย์ เมื่อช้อปตามเงื่อนไข',
    image: '/images/promos/promo-1.svg',
    imageAlt: 'ช้อปทุกวันศุกร์ รับแต้มคูณ 2 เท่า',
    href: MINIAPP_ROUTES.ENTRY,
  },
  rightBottom: {
    title: 'สุขสันต์เดือนเกิด รับส่วนลด 100 บาท + ฟรีกาแฟ 1 แก้ว',
    subtitle: 'กดรับคูปองของขวัญเดือนเกิดได้ในระบบสมาชิก TJ Member',
    image: '/images/promos/promo-3.svg',
    imageAlt: 'สุขสันต์เดือนเกิด รับส่วนลด 100 บาท พร้อมกาแฟฟรี 1 แก้ว',
    href: MINIAPP_ROUTES.ENTRY,
  },
};

export const ACTIVITY_BANNER_SLIDES: ActivityBannerSlide[] = [
  {
    id: 'act-eco-community',
    title: 'โครงการชวนพกถุงผ้า รักษ์ชุมชนภาคใต้ กับเตือนใจพาณิชย์',
    image: '/images/retail/posters/activity-community.svg',
    imageAlt: 'กิจกรรมชวนพกถุงผ้า ลดใช้พลาสติก รักษ์ชุมชนภาคใต้ 36 สาขา',
    href: RETAIL_ROUTES.NEWS,
    isDemo: true,
  },
  {
    id: 'act-member-day',
    title: 'กิจกรรมวันสมาชิก TJ Member Day · แต้มคูณ 2 ทุกวันศุกร์',
    image: '/images/retail/posters/activity-member-day.svg',
    imageAlt: 'กิจกรรมวันสมาชิก TJ Member Day ช้อปวันศุกร์รับแต้มสะสม x2',
    href: MINIAPP_ROUTES.ENTRY,
    isDemo: true,
  },
  {
    id: 'act-community-fair',
    title: 'คาราวานสินค้าประหยัด คู่ชุมชน 36 สาขา',
    image: '/images/retail/posters/activity-community-fair.svg',
    imageAlt: 'มหกรรมคาราวานสินค้าประหยัด เตือนใจคู่ชุมชน 36 สาขา',
    href: RETAIL_ROUTES.PROMOTIONS,
    isDemo: true,
  },
];

export const HOME_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'hl-branches',
    title: 'ค้นหาสาขาเตือนใจใกล้ฉัน ครอบคลุม 36 สาขา 9 จังหวัดภาคใต้',
    subtitle: 'ตรวจสอบเวลาเปิด-ปิด เบอร์ติดต่อ และนำทางผ่านแผนที่ Mapbox',
    image: '/images/retail/news-branches.svg',
    imageAlt: 'ระบบค้นหาสาขาเตือนใจใกล้ฉัน 36 สาขา 9 จังหวัดภาคใต้',
    href: RETAIL_ROUTES.BRANCHES,
  },
  {
    id: 'hl-member',
    title: 'เปิดตัว TJ Member โฉมใหม่ เชื่อมต่อสะดวกทั้งบน LINE และเว็บ',
    subtitle: 'ดูคะแนนสะสม คูปองส่วนลด และใบเสร็จดิจิทัลได้ในที่เดียว',
    image: '/images/retail/news-member-launch.svg',
    imageAlt: 'เปิดตัว TJ Member โฉมใหม่ เชื่อมต่อสะดวกทั้ง LINE และเว็บ',
    href: MINIAPP_ROUTES.ENTRY,
    isExternalMiniApp: true,
  },
  {
    id: 'hl-caravan',
    title: 'กิจกรรม “เตือนใจคู่ชุมชน” คาราวานสินค้าประหยัดประจำเดือน',
    subtitle: 'ช่วยลดค่าครองชีพและส่งมอบความคุ้มค่าให้ทุกครอบครัวในพื้นที่',
    image: '/images/retail/news-activity.svg',
    imageAlt: 'กิจกรรมเตือนใจคู่ชุมชน คาราวานสินค้าประหยัด',
    href: RETAIL_ROUTES.NEWS,
  },
];
