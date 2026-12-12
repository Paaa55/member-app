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
  tagline: string;
}

export interface CatalogProductSpec {
  label: string;
  value: string;
}

export interface Catalog20Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  unitLabel: string;
  categoryId: Exclude<Catalog20CategoryId, 'all'>;
  categoryName: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  specs: CatalogProductSpec[];
  isDemo: boolean;
}

export const CATALOG_20_CATEGORIES: Catalog20Category[] = [
  { id: 'all', name: 'สินค้าทั้งหมด', shortName: 'ทั้งหมด', tagline: 'รวมของใช้คัดสรรหลากหลายราคา' },
  { id: 'kitchen', name: 'เครื่องครัวและภาชนะ', shortName: 'เครื่องครัว', tagline: 'อุปกรณ์ทำครัว กล่องถนอมอาหาร' },
  { id: 'home', name: 'ของใช้ในบ้านและทำความสะอาด', shortName: 'ของใช้ในบ้าน', tagline: 'ตัวช่วยดูแลบ้านให้สะอาดน่าอยู่' },
  { id: 'storage', name: 'จัดเก็บและตะกร้า', shortName: 'จัดเก็บ/ตะกร้า', tagline: 'จัดระเบียบมุมบ้านให้ลงตัว' },
  { id: 'stationery', name: 'เครื่องเขียนและสำนักงาน', shortName: 'เครื่องเขียน', tagline: 'อุปกรณ์เรียนและทำงานสุดคุ้ม' },
  { id: 'personal', name: 'ของใช้ส่วนตัวและความงาม', shortName: 'ของใช้ส่วนตัว', tagline: 'ไอเทมดูแลตัวเองพกพาสะดวก' },
  { id: 'tools', name: 'อุปกรณ์ช่างและสวน', shortName: 'ช่างและสวน', tagline: 'ซ่อมแซมและดูแลสวนประจำบ้าน' },
];

/**
 * Decoupled DEMO Product Catalog for Tuenjai Retail Storefront.
 * Features realistic mixed retail prices (from ฿20 up to ฿299) with full detail metadata.
 * Explicitly marked `isDemo: true`; online Buy/Cart actions remain intentionally disabled.
 */
export const CATALOG_20_PRODUCTS: Catalog20Product[] = [
  // เครื่องครัวและภาชนะ
  {
    id: 'c20-kit-01',
    slug: 'vacuum-food-box-650ml',
    sku: 'TJ-KIT-001',
    name: 'กล่องถนอมอาหารฝาล็อกสูญญากาศ 650 มล.',
    unitLabel: '1 ชิ้น',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 59,
    originalPrice: 79,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-lunchbox.svg',
    imageAlt: 'กล่องถนอมอาหารฝาล็อกสูญญากาศ 650 มล.',
    description:
      'กล่องถนอมอาหารพลาสติกเกรดอาหาร BPA-Free มาพร้อมซีลยางซิลิโคนและฝาล็อก 4 ด้าน ช่วยเก็บรักษาความสดของอาหารได้ยาวนาน ป้องกันการรั่วซึม เหมาะทั้งแช่เย็นและพกพาอาหารกลางวัน',
    highlights: [
      'ฝาล็อก 4 ด้านพร้อมขอบยางซิลิโคน ป้องกันน้ำซุปหกเลอะเทอะ',
      'ผลิตจากพลาสติก PP เกรดอาหาร (Food Grade) ปราศจากสาร BPA',
      'อุ่นไมโครเวฟได้ (เปิดฝาออกก่อนอุ่น) และเข้าช่องแช่แข็งได้',
    ],
    specs: [
      { label: 'ความจุ', value: '650 มล.' },
      { label: 'วัสดุ', value: 'พลาสติก PP Food Grade + ยางซิลิโคน' },
      { label: 'หน่วยจำหน่าย', value: '1 ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-kit-02',
    slug: 'stainless-spatula-ladle-set',
    sku: 'TJ-KIT-002',
    name: 'ชุดตะหลิวและทัพพีสเตนเลสด้ามกันร้อน (คู่ 2 ชิ้น)',
    unitLabel: 'ชุด 2 ชิ้น',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 129,
    originalPrice: 159,
    badge: 'คุ้มมาก',
    image: '/images/retail/catalog20/item-utensil.svg',
    imageAlt: 'ชุดตะหลิวและทัพพีสเตนเลสด้ามกันร้อน',
    description:
      'ชุดเครื่องครัวสเตนเลสเนื้อหนา ทนทานไม่เป็นสนิม มาพร้อมด้ามจับหุ้มฉนวนกันความร้อนและรูแขวนจัดเก็บง่าย ใช้ได้กับกระทะและหม้อทุกประเภทในครัวเรือน',
    highlights: [
      'สเตนเลสเกรดครัวเรือน แข็งแรง ทนความร้อนสูง ไม่บิดงอ',
      'ด้ามจับกระชับมือ ช่วยลดการนำความร้อนขณะปรุงอาหาร',
      'ปลายด้ามมีรูสำหรับแขวน จัดเก็บเป็นระเบียบประหยัดพื้นที่',
    ],
    specs: [
      { label: 'จำนวนในชุด', value: '2 ชิ้น (ตะหลิว 1 + ทัพพี 1)' },
      { label: 'วัสดุ', value: 'สเตนเลส + ด้ามจับกันร้อน' },
      { label: 'การทำความสะอาด', value: 'ล้างน้ำยาล้างจานและเช็ดแห้ง' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-kit-03',
    slug: 'food-grade-mug-handle',
    sku: 'TJ-KIT-003',
    name: 'แก้วน้ำพลาสติกเกรดอาหารมีหูจับ (คละสี)',
    unitLabel: '1 ใบ',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 20,
    badge: 'ราคาเริ่มต้น',
    image: '/images/retail/catalog20/item-mug.svg',
    imageAlt: 'แก้วน้ำพลาสติกมีหูจับ',
    description:
      'แก้วน้ำอเนกประสงค์น้ำหนักเบา มีหูจับถนัดมือ ตกไม่แตกง่าย เหมาะสำหรับใช้ดื่มน้ำในบ้าน สำนักงาน หรือให้เด็ก ๆ ใช้งานได้อย่างปลอดภัย',
    highlights: [
      'น้ำหนักเบา หูจับโค้งมนจับถนัดมือทั้งเด็กและผู้ใหญ่',
      'พลาสติกหนาแข็งแรง ล้างทำความสะอาดง่าย ไม่เก็บกลิ่น',
      'มีหลายสีพาสเทลให้เลือกที่หน้าร้านสาขาเตือนใจ',
    ],
    specs: [
      { label: 'ความจุโดยประมาณ', value: '350 มล.' },
      { label: 'วัสดุ', value: 'พลาสติก PP เกรดอาหาร' },
      { label: 'หน่วยจำหน่าย', value: '1 ใบ (คละสี)' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-kit-04',
    slug: 'multi-purpose-chopping-board',
    sku: 'TJ-KIT-004',
    name: 'เขียงอเนกประสงค์ขอบกันลื่นพร้อมรูแขวน',
    unitLabel: '1 ชิ้น',
    categoryId: 'kitchen',
    categoryName: 'เครื่องครัว',
    price: 89,
    originalPrice: 109,
    image: '/images/retail/catalog20/item-board.svg',
    imageAlt: 'เขียงอเนกประสงค์ขอบกันลื่นพร้อมรูแขวน',
    description:
      'เขียงหั่นผัก ผลไม้ และเนื้อสัตว์ พื้นผิวทนรอยมีด ช่วยถนอมคมมีดพร้อมร่องกันน้ำไหลเลอะเคาน์เตอร์ครัว แห้งไว ลดการสะสมของกลิ่นอับ',
    highlights: [
      'มีร่องรอบขอบช่วยดักน้ำจากผักและผลไม้ไม่ให้ไหลเลอะโต๊ะ',
      'มีหูหิ้วในตัว แขวนผึ่งลมให้แห้งได้สะดวกหลังล้าง',
      'พื้นผิวไม่ดูดซึมน้ำ ล้างคราบมันออกง่าย',
    ],
    specs: [
      { label: 'ขนาดโดยประมาณ', value: '24 × 34 ซม.' },
      { label: 'วัสดุ', value: 'พลาสติก PE หนาพิเศษ Food Grade' },
      { label: 'หน่วยจำหน่าย', value: '1 ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },

  // ของใช้ในบ้านและทำความสะอาด
  {
    id: 'c20-hom-01',
    slug: 'non-slip-hanger-pack-5',
    sku: 'TJ-HOM-001',
    name: 'ไม้แขวนเสื้อเคลือบกันลื่น แพ็ก 5 ชิ้น',
    unitLabel: 'แพ็ก 5 ชิ้น',
    categoryId: 'home',
    categoryName: 'ของใช้ในบ้าน',
    price: 49,
    originalPrice: 59,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-hanger.svg',
    imageAlt: 'ไม้แขวนเสื้อเคลือบกันลื่น แพ็ก 5 ชิ้น',
    description:
      'ไม้แขวนเสื้อโครงแข็งแรงเคลือบผิวกันลื่น ป้องกันเสื้อผ้าหลุดร่วงจากไม้แขวน ใช้ได้ทั้งเสื้อเชิ้ต เสื้อยืด และเสื้อผ้าเนื้อลื่น ประหยัดพื้นที่ในตู้เสื้อผ้า',
    highlights: [
      'ผิวเคลือบกันลื่นช่วยให้เสื้อผ้าไม่เลื่อนหลุดง่ายแม้ตากกลางแจ้ง',
      'มีร่องคล้องสายเสื้อทั้งสองข้าง รองรับเสื้อผ้าหลายสไตล์',
      'แพ็กสุดคุ้ม 5 ชิ้น แข็งแรงไม่หักงอง่าย',
    ],
    specs: [
      { label: 'จำนวนบรรจุ', value: '5 ชิ้น / แพ็ก' },
      { label: 'วัสดุ', value: 'โครงโลหะเคลือบ PVC กันลื่น' },
      { label: 'การใช้งาน', value: 'ตากผ้าเปียกและจัดเก็บในตู้' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-hom-02',
    slug: 'dish-sponge-pack-4',
    sku: 'TJ-HOM-002',
    name: 'ฟองน้ำล้างจานใยขัดหนานุ่ม แพ็ก 4 ชิ้น',
    unitLabel: 'แพ็ก 4 ชิ้น',
    categoryId: 'home',
    categoryName: 'ของใช้ในบ้าน',
    price: 25,
    badge: 'คุ้มมาก',
    image: '/images/retail/catalog20/item-sponge.svg',
    imageAlt: 'ฟองน้ำล้างจานใยขัดหนานุ่ม แพ็ก 4 ชิ้น',
    description:
      'ฟองน้ำล้างจานสองด้าน ด้านฟองน้ำหนานุ่มช่วยอุ้มน้ำยาล้างจานให้เกิดฟองไว และด้านใยขัดช่วยขจัดคราบอาหารติดแน่นได้อย่างหมดจด',
    highlights: [
      'ฟองน้ำหนาแน่น อุ้มฟองดี ช่วยประหยัดน้ำยาล้างจาน',
      'แผ่นใยขัดทนทาน ขจัดคราบมันและคราบไหม้บนภาชนะได้ดี',
      'แพ็ก 4 ชิ้น เปลี่ยนใหม่ได้บ่อยเพื่อสุขอนามัยในครัว',
    ],
    specs: [
      { label: 'จำนวนบรรจุ', value: '4 ชิ้น / แพ็ก' },
      { label: 'ประเภท', value: 'ฟองน้ำ 2 หน้าพร้อมแผ่นใยขัด' },
      { label: 'การใช้งาน', value: 'ล้างจาน ชาม หม้อ และกระทะ' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-hom-03',
    slug: 'microfiber-cloth-pack-2',
    sku: 'TJ-HOM-003',
    name: 'ผ้าไมโครไฟเบอร์เช็ดอเนกประสงค์เนื้อหนา แพ็ก 2 ผืน',
    unitLabel: 'แพ็ก 2 ผืน',
    categoryId: 'home',
    categoryName: 'ของใช้ในบ้าน',
    price: 39,
    image: '/images/retail/catalog20/item-cloth.svg',
    imageAlt: 'ผ้าไมโครไฟเบอร์เช็ดอเนกประสงค์ แพ็ก 2 ผืน',
    description:
      'ผ้าไมโครไฟเบอร์เส้นใยละเอียด ซึมซับน้ำและดักจับฝุ่นได้ดีเยี่ยม ไม่ทิ้งขนหรือรอยขีดข่วน เหมาะสำหรับเช็ดโต๊ะ กระจก เฟอร์นิเจอร์ และรถยนต์',
    highlights: [
      'ซับน้ำได้รวดเร็ว แห้งไว ไม่เกิดกลิ่นอับชื้น',
      'เนื้อผ้านุ่มละเอียด ไม่ทำให้พื้นผิวกระจกหรือสีรถเป็นรอย',
      'ซักทำความสะอาดและนำกลับมาใช้ซ้ำได้หลายครั้ง',
    ],
    specs: [
      { label: 'ขนาดผ้า', value: '30 × 30 ซม.' },
      { label: 'จำนวนบรรจุ', value: '2 ผืน / แพ็ก' },
      { label: 'วัสดุ', value: 'เส้นใยไมโครไฟเบอร์' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },

  // จัดเก็บและตะกร้า
  {
    id: 'c20-str-01',
    slug: 'plastic-handle-basket-medium',
    sku: 'TJ-STR-001',
    name: 'ตะกร้าพลาสติกอเนกประสงค์มีหูหิ้ว ขนาดกลาง',
    unitLabel: '1 ใบ',
    categoryId: 'storage',
    categoryName: 'จัดเก็บ/ตะกร้า',
    price: 69,
    originalPrice: 89,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-basket.svg',
    imageAlt: 'ตะกร้าพลาสติกอเนกประสงค์มีหูหิ้ว ขนาดกลาง',
    description:
      'ตะกร้าพลาสติกโปร่งระบายอากาศได้ดี มาพร้อมหูหิ้วคู่แข็งแรง รองรับน้ำหนักได้ดี เหมาะสำหรับใส่ของใช้ในห้องน้ำ อุปกรณ์ซักรีด หรือจัดของในครัว',
    highlights: [
      'ดีไซน์ช่องโปร่งรอบใบ ช่วยระบายอากาศ ลดความอับชื้น',
      'หูหิ้วคู่จับถนัดมือ เคลื่อนย้ายสะดวกทั้งในบ้านและนอกบ้าน',
      'ซ้อนเก็บได้เมื่อไม่ใช้งาน ประหยัดพื้นที่จัดเก็บ',
    ],
    specs: [
      { label: 'ขนาดโดยประมาณ', value: '28 × 20 × 17 ซม.' },
      { label: 'วัสดุ', value: 'พลาสติก PP เกรด A แข็งแรง' },
      { label: 'หน่วยจำหน่าย', value: '1 ใบ' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-str-02',
    slug: 'adhesive-wall-hooks-pack-6',
    sku: 'TJ-STR-002',
    name: 'ตะขอแขวนติดผนังไม่ต้องเจาะ แพ็ก 6 ชิ้น',
    unitLabel: 'แพ็ก 6 ชิ้น',
    categoryId: 'storage',
    categoryName: 'จัดเก็บ/ตะกร้า',
    price: 29,
    badge: 'แนะนำ',
    image: '/images/retail/catalog20/item-hooks.svg',
    imageAlt: 'ตะขอแขวนติดผนังไม่ต้องเจาะ แพ็ก 6 ชิ้น',
    description:
      'ตะขอแขวนกาวติดแน่น ติดตั้งง่ายบนพื้นผิวเรียบ เช่น กระเบื้อง กระจก และตู้ไม้ โดยไม่ต้องเจาะผนัง ใช้แขวนผ้าเช็ดมือ พวงกุญแจ หรือเครื่องครัวขนาดเล็ก',
    highlights: [
      'ติดตั้งง่ายภายในไม่กี่วินาที ไม่ต้องใช้สว่านหรือตะปู',
      'แผ่นกาวกันน้ำ เหมาะใช้งานได้ทั้งในห้องครัวและห้องน้ำ',
      'แนะนำทำความสะอาดพื้นผิวและรอ 12 ชม. ก่อนแขวนของหนัก',
    ],
    specs: [
      { label: 'จำนวนบรรจุ', value: '6 ชิ้น / แพ็ก' },
      { label: 'พื้นผิวที่เหมาะสม', value: 'กระเบื้อง กระจก โลหะ ไม้เรียบ' },
      { label: 'การรับน้ำหนักแนะนำ', value: 'สูงสุดประมาณ 1.5 กก./ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-str-03',
    slug: 'drawer-organizer-3-slots',
    sku: 'TJ-STR-003',
    name: 'กล่องจัดระเบียบลิ้นชักแบ่ง 3 ช่อง อเนกประสงค์',
    unitLabel: '1 ชิ้น',
    categoryId: 'storage',
    categoryName: 'จัดเก็บ/ตะกร้า',
    price: 99,
    image: '/images/retail/catalog20/item-organizer.svg',
    imageAlt: 'กล่องจัดระเบียบลิ้นชักแบ่ง 3 ช่อง',
    description:
      'กล่องแบ่งช่องจัดระเบียบสำหรับโต๊ะทำงาน โต๊ะเครื่องแป้ง หรือลิ้นชักในครัว ช่วยแยกอุปกรณ์ชิ้นเล็กให้หยิบใช้งานง่ายเป็นสัดส่วน',
    highlights: [
      'แบ่ง 3 ช่องขนาดลงตัว จัดเก็บอุปกรณ์ชิ้นเล็กได้เป็นระเบียบ',
      'ขอบมนเรียบ ปลอดภัยไม่บาดมือ ล้างทำความสะอาดง่าย',
      'โทนสีเรียบสบายตา เข้ากับการตกแต่งบ้านทุกสไตล์',
    ],
    specs: [
      { label: 'จำนวนช่อง', value: '3 ช่องแบ่งชัดเจน' },
      { label: 'วัสดุ', value: 'พลาสติก PP เนื้อด้าน' },
      { label: 'หน่วยจำหน่าย', value: '1 ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },

  // เครื่องเขียนและสำนักงาน
  {
    id: 'c20-sta-01',
    slug: 'ballpoint-pen-blue-pack-5',
    sku: 'TJ-STA-001',
    name: 'ชุดปากกาลูกลื่นหมึกน้ำเงิน 0.5 มม. แพ็ก 5 ด้าม',
    unitLabel: 'แพ็ก 5 ด้าม',
    categoryId: 'stationery',
    categoryName: 'เครื่องเขียน',
    price: 35,
    badge: 'ขายดี',
    image: '/images/retail/catalog20/item-pens.svg',
    imageAlt: 'ชุดปากกาลูกลื่นหมึกน้ำเงิน แพ็ก 5 ด้าม',
    description:
      'ปากกาลูกลื่นหัวขนาด 0.5 มม. เขียนลื่นสม่ำเสมอ หมึกแห้งไวไม่เปื้อนมือ เหมาะสำหรับนักเรียน นักศึกษา และงานเอกสารประจำวันในสำนักงาน',
    highlights: [
      'หัวปากกา 0.5 มม. เส้นคมชัด เขียนลื่นไม่สะดุด',
      'ด้ามจับน้ำหนักพอดีมือ เขียนต่อเนื่องได้นานไม่เมื่อย',
      'แพ็ก 5 ด้าม ราคาประหยัดคุ้มค่าสำหรับทั้งครอบครัว',
    ],
    specs: [
      { label: 'ขนาดหัวปากกา', value: '0.5 มม.' },
      { label: 'สีหมึก', value: 'น้ำเงิน' },
      { label: 'จำนวนบรรจุ', value: '5 ด้าม / แพ็ก' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-sta-02',
    slug: 'kraft-spiral-notebook-a5',
    sku: 'TJ-STA-002',
    name: 'สมุดโน้ตสันห่วงปกคราฟท์ ขนาด A5 (60 แผ่น)',
    unitLabel: '1 เล่ม',
    categoryId: 'stationery',
    categoryName: 'เครื่องเขียน',
    price: 45,
    badge: 'มาใหม่',
    image: '/images/retail/catalog20/item-notebook.svg',
    imageAlt: 'สมุดโน้ตสันห่วงปกคราฟท์ ขนาด A5',
    description:
      'สมุดโน้ตปกกระดาษคราฟท์สไตล์มินิมอล เข้าเล่มสันห่วงโลหะกางได้ 360 องศา เนื้อกระดาษถนอมสายตา เขียนได้ทั้งปากกาลูกลื่นและปากกาเจล',
    highlights: [
      'สันห่วงแข็งแรง เปิดกางเขียนได้เรียบสนิททุกหน้า',
      'เนื้อกระดาษหนา 70 แกรม หมึกไม่ซึมทะลุหลังแผ่น',
      'ขนาด A5 พกใส่กระเป๋าได้สะดวก',
    ],
    specs: [
      { label: 'ขนาดสมุด', value: 'A5 (14.8 × 21 ซม.)' },
      { label: 'จำนวนหน้า', value: '60 แผ่น (120 หน้า)' },
      { label: 'รูปแบบเส้น', value: 'มีเส้นบรรทัด' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-sta-03',
    slug: 'mini-tape-dispenser-set',
    sku: 'TJ-STA-003',
    name: 'เทปใสพร้อมแท่นตัดมินิใช้งานสะดวก',
    unitLabel: '1 ชุด',
    categoryId: 'stationery',
    categoryName: 'เครื่องเขียน',
    price: 20,
    badge: 'ราคาเริ่มต้น',
    image: '/images/retail/catalog20/item-tape.svg',
    imageAlt: 'เทปใสพร้อมแท่นตัดมินิ',
    description:
      'แท่นตัดเทปขนาดกะทัดรัดพร้อมม้วนเทปใสในตัว ฟันตัดคมตัดเทปได้เรียบง่ายในมือเดียว เหมาะสำหรับห่อของขวัญ งานฝีมือ และติดเอกสาร',
    highlights: [
      'มาพร้อมม้วนเทปใสในชุด พร้อมใช้งานได้ทันที',
      'ขนาดกะทัดรัด วางบนโต๊ะทำงานไม่เกะกะและพกพาได้',
      'เนื้อเทปใสเหนียวติดแน่น ไม่ทิ้งคราบกาวง่าย',
    ],
    specs: [
      { label: 'ขนาดหน้าเทป', value: '18 มม.' },
      { label: 'อุปกรณ์ในชุด', value: 'แท่นตัดมินิ 1 ชิ้น + เทปใส 1 ม้วน' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },

  // ของใช้ส่วนตัวและความงาม
  {
    id: 'c20-per-01',
    slug: 'massage-hair-brush-pastel',
    sku: 'TJ-PER-001',
    name: 'หวีแปรงผมนวดหนังศีรษะด้ามพาสเทล',
    unitLabel: '1 ชิ้น',
    categoryId: 'personal',
    categoryName: 'ของใช้ส่วนตัว',
    price: 79,
    originalPrice: 99,
    image: '/images/retail/catalog20/item-brush.svg',
    imageAlt: 'หวีแปรงผมนวดหนังศีรษะด้ามพาสเทล',
    description:
      'หวีแปรงปุ่มนวดมนช่วยสางผมพันกันอย่างอ่อนโยน ลดการขาดหลุดร่วง พร้อมช่วยนวดผ่อนคลายหนังศีรษะทุกครั้งที่แปรงผม',
    highlights: [
      'ปลายซี่หวีทรงกลมมน อ่อนโยนต่อหนังศีรษะ ไม่ขูดระคายเคือง',
      'แผ่นรองลมยืดหยุ่น ช่วยลดแรงดึงรั้งเส้นผมที่พันกัน',
      'ด้ามจับทรงโค้งถนัดมือ น้ำหนักเบา',
    ],
    specs: [
      { label: 'ความยาว', value: 'ประมาณ 22 ซม.' },
      { label: 'การใช้งาน', value: 'เหมาะกับผมตรง ผมหยักศก และผมยาว' },
      { label: 'หน่วยจำหน่าย', value: '1 ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-per-02',
    slug: 'minimal-folding-table-mirror',
    sku: 'TJ-PER-002',
    name: 'กระจกพับตั้งโต๊ะมินิมอลพกพาสะดวก',
    unitLabel: '1 ชิ้น',
    categoryId: 'personal',
    categoryName: 'ของใช้ส่วนตัว',
    price: 149,
    originalPrice: 179,
    badge: 'มาใหม่',
    image: '/images/retail/catalog20/item-mirror.svg',
    imageAlt: 'กระจกพับตั้งโต๊ะมินิมอล',
    description:
      'กระจกเงาบานใสคมชัดไม่หลอกตา ปรับองศาการตั้งโต๊ะได้หลายระดับ พับเก็บแบนเรียบพกพาใส่กระเป๋าเดินทางได้สะดวก',
    highlights: [
      'หน้ากระจกใสคมชัด สะท้อนภาพจริงไม่บิดเบือน',
      'ฐานพับปรับองศาได้มั่นคง เหมาะสำหรับแต่งหน้าและดูแลผิว',
      'พับเก็บได้บางเฉียบ พกไปเที่ยวหรือหอพักได้ง่าย',
    ],
    specs: [
      { label: 'ขนาดหน้ากระจก', value: 'ประมาณ 15 × 20 ซม.' },
      { label: 'วัสดุกรอบ', value: 'พลาสติก ABS ผิวด้าน' },
      { label: 'หน่วยจำหน่าย', value: '1 ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },

  // อุปกรณ์ช่างและสวน
  {
    id: 'c20-tls-01',
    slug: 'dual-head-screwdriver-grip',
    sku: 'TJ-TLS-001',
    name: 'ไขควงสลับหัวแบน-แฉก ด้ามยางกันลื่น',
    unitLabel: '1 ชิ้น',
    categoryId: 'tools',
    categoryName: 'ช่างและสวน',
    price: 119,
    badge: 'แนะนำ',
    image: '/images/retail/catalog20/item-screwdriver.svg',
    imageAlt: 'ไขควงสลับหัวแบน-แฉก ด้ามยางกันลื่น',
    description:
      'ไขควงอเนกประสงค์ 2-in-1 ถอดสลับแกนระหว่างหัวแฉกและหัวแบนได้ในด้ามเดียว แกนเหล็กแข็งแรงพร้อมปลายแม่เหล็กช่วยดูดสกรูไม่ให้หล่นหาย',
    highlights: [
      'สลับใช้ได้ทั้งหัวแฉก (+) และหัวแบน (-) ในด้ามเดียว',
      'ด้ามหุ้มยางกันลื่น ออกแรงขันได้เต็มที่ถนัดมือ',
      'เหมาะเป็นเครื่องมือพื้นฐานติดบ้านสำหรับซ่อมแซมทั่วไป',
    ],
    specs: [
      { label: 'ประเภทหัว', value: 'สลับหัวแฉก + หัวแบน (2-in-1)' },
      { label: 'วัสดุแกน', value: 'เหล็กกล้าชุบแข็ง' },
      { label: 'หน่วยจำหน่าย', value: '1 ชิ้น' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-tls-02',
    slug: 'spray-bottle-500ml',
    sku: 'TJ-TLS-002',
    name: 'ขวดฟ็อกกี้ฉีดน้ำอเนกประสงค์ 500 มล.',
    unitLabel: '1 ขวด',
    categoryId: 'tools',
    categoryName: 'ช่างและสวน',
    price: 55,
    image: '/images/retail/catalog20/item-spray.svg',
    imageAlt: 'ขวดฟ็อกกี้ฉีดน้ำอเนกประสงค์ 500 มล.',
    description:
      'ขวดสเปรย์หัวฉีดปรับระดับความฟุ้งได้ ใช้ได้ทั้งรดน้ำต้นไม้ รีดผ้า หรือผสมน้ำยาทำความสะอาดทั่วไป หัวกดนิ่มมือไม่ติดขัด',
    highlights: [
      'หมุนปรับหัวสเปรย์ได้ทั้งแบบละอองฝอยละเอียดและแบบเส้นตรง',
      'ตัวขวดพลาสติกหนา จับกระชับมือ บรรจุได้ถึง 500 มล.',
      'ใช้งานได้หลากหลายทั้งงานบ้านและงานสวน',
    ],
    specs: [
      { label: 'ความจุ', value: '500 มล.' },
      { label: 'หัวฉีด', value: 'ปรับได้ 2 โหมด + ล็อกปิด' },
      { label: 'หน่วยจำหน่าย', value: '1 ขวด' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
  {
    id: 'c20-tls-03',
    slug: 'minimal-plant-pot-saucer-4in',
    sku: 'TJ-TLS-003',
    name: 'ชุดกระถางต้นไม้มินิมอลพร้อมจานรอง (ชุด 3 ใบ ขนาด 4 นิ้ว)',
    unitLabel: 'ชุด 3 ใบ',
    categoryId: 'tools',
    categoryName: 'ช่างและสวน',
    price: 199,
    originalPrice: 249,
    badge: 'โปรพิเศษ',
    image: '/images/retail/catalog20/item-pot.svg',
    imageAlt: 'ชุดกระถางต้นไม้มินิมอลพร้อมจานรอง',
    description:
      'ชุดกระถางปลูกต้นไม้สไตล์มินิมอลโทนสีขาว-เขียว มาพร้อมจานรองก้นกระถางครบชุด มีรูระบายน้ำด้านล่าง เหมาะปลูกไม้ฟอกอากาศ แคคตัส หรือไม้ประดับตั้งโต๊ะ',
    highlights: [
      'ครบชุด 3 ใบพร้อมจานรองกันน้ำเลอะโต๊ะและระเบียง',
      'มีรูระบายอากาศและน้ำที่ก้นกระถาง ช่วยให้รากพืชแข็งแรง',
      'วัสดุพลาสติกหนา ทนแดดทนฝน น้ำหนักเบาเคลื่อนย้ายง่าย',
    ],
    specs: [
      { label: 'ขนาดปากกระถาง', value: '4 นิ้ว' },
      { label: 'จำนวนในชุด', value: 'กระถาง 3 ใบ + จานรอง 3 ชิ้น' },
      { label: 'วัสดุ', value: 'พลาสติก PP ทนแดด' },
      { label: 'สถานะข้อมูล', value: 'สินค้าตัวอย่าง (DEMO)' },
    ],
    isDemo: true,
  },
];

export function getCatalogProductBySlug(slug: string): Catalog20Product | undefined {
  return CATALOG_20_PRODUCTS.find((item) => item.slug === slug);
}

export function getRelatedCatalogProducts(
  product: Catalog20Product,
  limit = 4,
): Catalog20Product[] {
  const sameCategory = CATALOG_20_PRODUCTS.filter(
    (item) => item.categoryId === product.categoryId && item.id !== product.id,
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = CATALOG_20_PRODUCTS.filter(
    (item) => item.categoryId !== product.categoryId && item.id !== product.id,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getCatalogDiscountPercent(product: Catalog20Product): number | null {
  if (
    typeof product.originalPrice !== 'number' ||
    product.originalPrice <= product.price ||
    product.originalPrice <= 0
  ) {
    return null;
  }
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}
