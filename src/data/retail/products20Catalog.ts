export type Catalog20CategoryId =
  | 'all'
  | 'kitchen'
  | 'home'
  | 'storage'
  | 'stationery'
  | 'personal'
  | 'tools';

export interface Catalog20Category {
  id: Catalog20CategoryId;
  name: string;
  shortName: string;
}

export interface Catalog20Product {
  id: string;
  sku: string;
  name: string;
  unitLabel: string;
  categoryId: Exclude<Catalog20CategoryId, 'all'>;
  categoryName: string;
  price: number;
  badge?: string;
  image: string;
  imageAlt: string;
  isDemo: boolean;
}

export const CATALOG_20_CATEGORIES: Catalog20Category[] = [
  { id: 'all', name: 'สินค้าทั้งหมด', shortName: 'ทั้งหมด' },
  { id: 'kitchen', name: 'เครื่องครัวและภาชนะ', shortName: 'เครื่องครัว' },
  { id: 'home', name: 'ของใช้ในบ้านและทำความสะอาด', shortName: 'ของใช้ในบ้าน' },
  { id: 'storage', name: 'จัดเก็บและตะกร้า', shortName: 'จัดเก็บ/ตะกร้า' },
  { id: 'stationery', name: 'เครื่องเขียนและสำนักงาน', shortName: 'เครื่องเขียน' },
  { id: 'personal', name: 'ของใช้ส่วนตัวและความงาม', shortName: 'ของใช้ส่วนตัว' },
  { id: 'tools', name: 'อุปกรณ์ช่างและสวน', shortName: 'ช่างและสวน' },
];

/**
 * Decoupled DEMO Product Catalog for Tuenjai "ทุกอย่าง 20 บาท" Storefront.
 * Explicitly marked `isDemo: true`; online Buy/Cart actions are intentionally disabled.
 */
export const CATALOG_20_PRODUCTS: Catalog20Product[] = [
  // เครื่องครัวและภาชนะ
  {
    id: 'c20-kit-01',
    sku: 'TJ20-KIT-001',
    name: 'กล่องถนอมอาหารฝาล็อกสูญญากาศ 650 มล.',
    unitLabel: '1 ชิ้น',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 20,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-lunchbox.svg',
    imageAlt: 'กล่องถนอมอาหารฝาล็อกสูญญากาศ 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-kit-02',
    sku: 'TJ20-KIT-002',
    name: 'ตะหลิวและทัพพีสเตนเลสด้ามกันร้อน',
    unitLabel: '1 ชิ้น',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 20,
    image: '/images/retail/catalog20/item-utensil.svg',
    imageAlt: 'ตะหลิวและทัพพีสเตนเลส 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-kit-03',
    sku: 'TJ20-KIT-003',
    name: 'แก้วน้ำพลาสติกเกรดอาหารมีหูจับ (คละสี)',
    unitLabel: '1 ใบ',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 20,
    badge: 'มาใหม่',
    image: '/images/retail/catalog20/item-mug.svg',
    imageAlt: 'แก้วน้ำพลาสติกมีหูจับ 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-kit-04',
    sku: 'TJ20-KIT-004',
    name: 'เขียงอเนกประสงค์พร้อมรูแขวน ขนาดพกพา',
    unitLabel: '1 ชิ้น',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 20,
    image: '/images/retail/catalog20/item-board.svg',
    imageAlt: 'เขียงอเนกประสงค์ 20 บาท',
    isDemo: true,
  },

  // ของใช้ในบ้านและทำความสะอาด
  {
    id: 'c20-hom-01',
    sku: 'TJ20-HOM-001',
    name: 'ไม้แขวนเสื้อเคลือบกันลื่น แพ็ก 5 ชิ้น',
    unitLabel: 'แพ็ก 5 ชิ้น',
    categoryId: 'home',
    categoryName: 'ของใช้ในบ้าน',
    price: 20,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-hanger.svg',
    imageAlt: 'ไม้แขวนเสื้อแพ็ก 5 ชิ้น 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-hom-02',
    sku: 'TJ20-HOM-002',
    name: 'ฟองน้ำล้างจานตาข่ายหนานุ่ม แพ็ก 4 ชิ้น',
    unitLabel: 'แพ็ก 4 ชิ้น',
    categoryId: 'home',
    categoryName: 'ของใช้ในบ้าน',
    price: 20,
    badge: 'คุ้มมาก',
    image: '/images/retail/catalog20/item-sponge.svg',
    imageAlt: 'ฟองน้ำล้างจานแพ็ก 4 ชิ้น 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-hom-03',
    sku: 'TJ20-HOM-003',
    name: 'ผ้าไมโครไฟเบอร์เช็ดอเนกประสงค์ แพ็ก 2 ผืน',
    unitLabel: 'แพ็ก 2 ผืน',
    categoryId: 'home',
    categoryName: 'ของใช้ในบ้าน',
    price: 20,
    image: '/images/retail/catalog20/item-cloth.svg',
    imageAlt: 'ผ้าไมโครไฟเบอร์แพ็ก 2 ผืน 20 บาท',
    isDemo: true,
  },

  // จัดเก็บและตะกร้า
  {
    id: 'c20-str-01',
    sku: 'TJ20-STR-001',
    name: 'ตะกร้าพลาสติกอเนกประสงค์มีหูหิ้ว ขนาดกลาง',
    unitLabel: '1 ใบ',
    categoryId: 'storage',
    categoryName: 'จัดเก็บ/ตะกร้า',
    price: 20,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-basket.svg',
    imageAlt: 'ตะกร้าพลาสติกอเนกประสงค์ 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-str-02',
    sku: 'TJ20-STR-002',
    name: 'ตะขอแขวนติดผนังไม่ต้องเจาะ แพ็ก 6 ชิ้น',
    unitLabel: 'แพ็ก 6 ชิ้น',
    categoryId: 'storage',
    categoryName: 'จัดเก็บ/ตะกร้า',
    price: 20,
    badge: 'แนะนำ',
    image: '/images/retail/catalog20/item-hooks.svg',
    imageAlt: 'ตะขอแขวนติดผนังแพ็ก 6 ชิ้น 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-str-03',
    sku: 'TJ20-STR-003',
    name: 'กล่องจัดระเบียบลิ้นชักแบ่ง 3 ช่อง',
    unitLabel: '1 ชิ้น',
    categoryId: 'storage',
    categoryName: 'จัดเก็บ/ตะกร้า',
    price: 20,
    image: '/images/retail/catalog20/item-organizer.svg',
    imageAlt: 'กล่องจัดระเบียบลิ้นชัก 20 บาท',
    isDemo: true,
  },

  // เครื่องเขียนและสำนักงาน
  {
    id: 'c20-sta-01',
    sku: 'TJ20-STA-001',
    name: 'ชุดปากกาลูกลื่นหมึกน้ำเงิน 0.5 มม. แพ็ก 5 ด้าม',
    unitLabel: 'แพ็ก 5 ด้าม',
    categoryId: 'stationery',
    categoryName: 'เครื่องเขียน',
    price: 20,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-pens.svg',
    imageAlt: 'ชุดปากกาลูกลื่นแพ็ก 5 ด้าม 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-sta-02',
    sku: 'TJ20-STA-002',
    name: 'สมุดโน้ตสันห่วงปกคราฟท์ ขนาด A5 (60 แผ่น)',
    unitLabel: '1 เล่ม',
    categoryId: 'stationery',
    categoryName: 'เครื่องเขียน',
    price: 20,
    badge: 'มาใหม่',
    image: '/images/retail/catalog20/item-notebook.svg',
    imageAlt: 'สมุดโน้ตสันห่วง A5 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-sta-03',
    sku: 'TJ20-STA-003',
    name: 'เทปใสพร้อมแท่นตัดมินิใช้งานสะดวก',
    unitLabel: '1 ชุด',
    categoryId: 'stationery',
    categoryName: 'เครื่องเขียน',
    price: 20,
    image: '/images/retail/catalog20/item-tape.svg',
    imageAlt: 'เทปใสพร้อมแท่นตัดมินิ 20 บาท',
    isDemo: true,
  },

  // ของใช้ส่วนตัวและความงาม
  {
    id: 'c20-per-01',
    sku: 'TJ20-PER-001',
    name: 'หวีแปรงผมนวดหนังศีรษะด้ามพาสเทล',
    unitLabel: '1 ชิ้น',
    categoryId: 'personal',
    categoryName: 'ของใช้ส่วนตัว',
    price: 20,
    image: '/images/retail/catalog20/item-brush.svg',
    imageAlt: 'หวีแปรงผม 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-per-02',
    sku: 'TJ20-PER-002',
    name: 'กระจกพับตั้งโต๊ะมินิมอลพกพาสะดวก',
    unitLabel: '1 ชิ้น',
    categoryId: 'personal',
    categoryName: 'ของใช้ส่วนตัว',
    price: 20,
    badge: 'มาใหม่',
    image: '/images/retail/catalog20/item-mirror.svg',
    imageAlt: 'กระจกพับตั้งโต๊ะมินิมอล 20 บาท',
    isDemo: true,
  },

  // อุปกรณ์ช่างและสวน
  {
    id: 'c20-tls-01',
    sku: 'TJ20-TLS-001',
    name: 'ไขควงสลับหัวแบน-แฉก ด้ามยางกันลื่น',
    unitLabel: '1 ชิ้น',
    categoryId: 'tools',
    categoryName: 'ช่างและสวน',
    price: 20,
    badge: 'แนะนำ',
    image: '/images/retail/catalog20/item-screwdriver.svg',
    imageAlt: 'ไขควงสลับหัว 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-tls-02',
    sku: 'TJ20-TLS-002',
    name: 'ขวดฟ็อกกี้ฉีดน้ำอเนกประสงค์ 500 มล.',
    unitLabel: '1 ขวด',
    categoryId: 'tools',
    categoryName: 'ช่างและสวน',
    price: 20,
    image: '/images/retail/catalog20/item-spray.svg',
    imageAlt: 'ขวดฟ็อกกี้ฉีดน้ำ 500 มล. 20 บาท',
    isDemo: true,
  },
  {
    id: 'c20-tls-03',
    sku: 'TJ20-TLS-003',
    name: 'กระถางต้นไม้มินิมอลพร้อมจานรอง ขนาด 4 นิ้ว',
    unitLabel: '1 ชุด',
    categoryId: 'tools',
    categoryName: 'ช่างและสวน',
    price: 20,
    image: '/images/retail/catalog20/item-pot.svg',
    imageAlt: 'กระถางต้นไม้มินิมอลพร้อมจานรอง 20 บาท',
    isDemo: true,
  },
];
