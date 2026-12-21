export interface PromoItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface CouponItem {
  id: string;
  image: string;
  title: string;
  desc: string;
  exp: string;
  tag: string;
  code: string;
  barcodeValue: string;
  terms: string[];
}

export interface MissionItem {
  id: string;
  title: string;
  desc: string;
  current: number;
  target: number;
  unit: string;
  reward: string;
  category: 'shopping' | 'fresh' | 'invite' | 'coffee';
  imageUrl?: string | null;
}

export interface BranchItem {
  id: string;
  code: string;
  name: string;
  address: string;
  hours: string;
  distance: string;
  isOpen: boolean;
}

export interface ReceiptLineItem {
  name: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PurchaseHistoryItem {
  id: string;
  date: string;
  branch: string;
  posNo: string;
  amount: string;
  pointsEarned: string;
  itemsCount: string;
  paymentMethod: string;
  cashReceived?: number;
  changeAmount?: number;
  cashier: string;
  subtotal: number;
  discount: number;
  netTotal: number;
  pointsBefore: number;
  pointsEarnedNum: number;
  pointsUsed: number;
  pointsBalance: number;
  items: ReceiptLineItem[];
}

export interface RedeemRewardItem {
  id: string;
  posItemCode?: string;
  image: string;
  title: string;
  desc: string;
  pointsCost: number;
  tag: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  category: 'promo' | 'points' | 'coupon';
  unread?: boolean;
  receiptId?: string;
}

export const PROMO_ITEMS: PromoItem[] = [
  {
    id: 'PROMO-01',
    image: '/images/promos/promo-1.svg',
    title: 'ช้อปทุกวันศุกร์ รับแต้ม x2 เท่า!',
    subtitle: 'เมื่อช้อปครบ 300 บาทขึ้นไป ทุกสาขาในเครือเตือนใจ',
    badge: 'สมาชิกเตือนใจสุดคุ้ม',
    period: 'วันนี้ - 31 ธ.ค. 2569',
    description:
      'สิทธิพิเศษสำหรับสมาชิกเตือนใจ Member เพียงแสดงบาร์โค้ดบัตรสมาชิกที่จุดชำระเงินทุกวันศุกร์ รับคะแนนสะสมคูณ 2 ทันทีแบบไม่จำกัดจำนวนครั้ง',
    highlights: [
      'ยอดซื้อครบ 300 บาทขึ้นไปต่อใบเสร็จ',
      'คะแนนพิเศษเข้าบัญชีอัตโนมัติทันทีหลังชำระเงิน',
      'ร่วมรายการทุกสาขาในเครือเตือนใจพาณิชย์',
    ],
  },
  {
    id: 'PROMO-02',
    image: '/images/promos/promo-2.svg',
    title: 'เทศกาลลดแรงคู่ชุมชน สูงสุด 40%',
    subtitle: 'ข้าวสาร น้ำมันพืช ของใช้ในบ้าน ราคาพิเศษเฉพาะสมาชิก',
    badge: 'HOT DEAL',
    period: '1 - 31 ธ.ค. 2569',
    description:
      'คัดสรรสินค้าอุปโภคบริโภคจำเป็นประจำบ้าน มาลดราคาพิเศษช่วยประหยัดค่าครองชีพให้ครอบครัวสมาชิกเตือนใจตลอดทั้งเดือน',
    highlights: [
      'ลดทันทีที่เคาน์เตอร์เพียงสแกนบาร์โค้ดสมาชิก',
      'สินค้าเข้าร่วมกว่า 200 รายการทั้งแผนกอาหารและของใช้',
      'สามารถใช้ร่วมกับคูปองส่วนลดเงินสดได้ตามเงื่อนไข',
    ],
  },
  {
    id: 'PROMO-03',
    image: '/images/promos/promo-3.svg',
    title: 'สุขสันต์เดือนเกิด รับส่วนลด 100 บาท',
    subtitle: 'พร้อมเครื่องดื่มเย็นฟรี 1 แก้ว ที่มุมกาแฟเตือนใจ',
    badge: 'สิทธิพิเศษเดือนเกิด',
    period: 'ตลอดเดือนเกิดของคุณ',
    description:
      'เตือนใจขอร่วมฉลองเดือนเกิดของคุณ มอบส่วนลดท้ายบิล 100 บาท เมื่อช้อปครบ 600 บาท พร้อมเครื่องดื่มกาแฟสดฟรี 1 แก้ว',
    highlights: [
      'กดรับสิทธิ์ได้ที่จุดบริการลูกค้าหรือแสดงบัตรสมาชิกที่แคชเชียร์',
      'ใช้สิทธิ์ได้ 1 ครั้งภายในเดือนเกิดของสมาชิก',
      'เฉพาะสมาชิกที่ระบุวันเกิดในระบบแล้วเท่านั้น',
    ],
  },
];

export const BIRTHDAY_COUPON: CouponItem = {
  id: 'CPN-BDAY',
  image: '/images/coupons/coupon-birthday.svg',
  title: 'ของขวัญวันเกิด ส่วนลด 100 บาท + ฟรีกาแฟ 1 แก้ว',
  desc: 'มอบเป็นของขวัญพิเศษในเดือนเกิด เมื่อช้อปครบ 600 บาท พร้อมกาแฟสดฟรี 1 แก้ว',
  exp: 'ตลอดเดือนเกิดของคุณ',
  tag: 'ของขวัญวันเกิด',
  code: 'TJBDAY100',
  barcodeValue: 'TJBDAY100GIFT',
  terms: [
    'แสดงบาร์โค้ดนี้ให้พนักงานสแกนที่จุดชำระเงินเพื่อรับส่วนลด 100 บาท (เมื่อช้อปครบ 600 บาท)',
    'รับเครื่องดื่มกาแฟสดร้อนหรือเย็นฟรี 1 แก้ว ที่มุมกาแฟเตือนใจทุกสาขา',
    'จำกัด 1 สิทธิ์ต่อสมาชิก ตลอดเดือนเกิดของคุณ',
  ],
};

export const COUPON_ITEMS: CouponItem[] = [
  {
    id: 'CPN-01',
    image: '/images/coupons/coupon-50.svg',
    title: 'ส่วนลดเงินสด 50 บาท',
    desc: 'เมื่อซื้อสินค้าในเครือเตือนใจพาณิชย์ครบ 500 บาท',
    exp: '31 ธ.ค. 2569',
    tag: 'ยอดนิยม',
    code: 'TJ50OFF',
    barcodeValue: 'TJCPN50OFF2026',
    terms: [
      'แสดงบาร์โค้ดคูปองนี้ให้แคชเชียร์สแกนก่อนชำระเงิน',
      'ใช้ได้เมื่อมียอดซื้อครบ 500 บาทขึ้นไปต่อใบเสร็จ',
      'จำกัด 1 คูปองต่อ 1 ใบเสร็จ ไม่สามารถแลกเปลี่ยนเป็นเงินสดได้',
    ],
  },
  {
    id: 'CPN-02',
    image: '/images/coupons/coupon-coffee.svg',
    title: 'ฟรี เครื่องดื่มกาแฟ 1 แก้ว',
    desc: 'รับสิทธิ์เครื่องดื่มฟรีที่มุมกาแฟทุกสาขา',
    exp: '15 ธ.ค. 2569',
    tag: 'สมาชิกเท่านั้น',
    code: 'TJCOFFEE',
    barcodeValue: 'TJCPNCOFFEE26',
    terms: [
      'รับฟรีอเมริกาโน่ ลาเต้ หรือชาไทย ขนาดปกติ 1 แก้ว',
      'ใช้สิทธิ์ได้ที่มุมกาแฟเตือนใจทุกสาขาที่ร่วมรายการ',
      'แสดงบาร์โค้ดคูปองต่อพนักงานก่อนสั่งเครื่องดื่ม',
    ],
  },
  {
    id: 'CPN-03',
    image: '/images/coupons/coupon-double.svg',
    title: 'คะแนนสะสม x2 เท่า',
    desc: 'สำหรับการซื้อสินค้าแผนกของใช้ในครัวเรือน',
    exp: '31 ม.ค. 2570',
    tag: 'โบนัสแต้ม',
    code: 'TJDOUBLE',
    barcodeValue: 'TJCPN2XPTS2027',
    terms: [
      'รับคะแนนสะสมคูณ 2 สำหรับสินค้าหมวดของใช้ในบ้าน',
      'ไม่มีขั้นต่ำในการซื้อ ใช้ได้ 1 ครั้งตลอดรายการ',
      'คะแนนโบนัสจะเข้าสู่ระบบทันทีหลังปิดบิล',
    ],
  },
];

export const MISSION_ITEMS: MissionItem[] = [
  {
    id: 'MSN-01',
    title: 'ช้อปครบ 4 ครั้งในเดือนนี้',
    desc: 'ยอดซื้อขั้นต่ำ 200 บาทต่อครั้ง เพื่อรับแต้มโบนัส',
    current: 2,
    target: 4,
    unit: 'ครั้ง',
    reward: '+50 แต้ม',
    category: 'shopping',
  },
  {
    id: 'MSN-02',
    title: 'สะสมยอดช้อปแผนกของสดครบ 1,500฿',
    desc: 'ผัก ผลไม้ เนื้อสัตว์สดใหม่ทุกวันที่เตือนใจ',
    current: 950,
    target: 1500,
    unit: 'บาท',
    reward: 'คูปองลด 40฿',
    category: 'fresh',
  },
  {
    id: 'MSN-03',
    title: 'ดื่มกาแฟมุมเตือนใจครบ 3 แก้ว',
    desc: 'สะสมครบ 3 แก้วรับฟรีเครื่องดื่มเย็น 1 แก้ว',
    current: 1,
    target: 3,
    unit: 'แก้ว',
    reward: 'ฟรี 1 แก้ว',
    category: 'coffee',
  },
  {
    id: 'MSN-04',
    title: 'ชวนเพื่อนสมัคร เตือนใจ Member',
    desc: 'รับแต้มพิเศษทันทีเมื่อเพื่อนช้อปครั้งแรก',
    current: 0,
    target: 1,
    unit: 'คน',
    reward: '+100 แต้ม',
    category: 'invite',
  },
];

export const BRANCH_ITEMS: BranchItem[] = [
  {
    id: 'BR-HQ',
    code: 'HQ',
    name: 'เตือนใจ สำนักงานใหญ่ (HQ)',
    address: 'ถ.ชยางกูร อ.เมือง จ.อุบลราชธานี',
    hours: '07:00 - 21:00 น.',
    distance: '1.2 กม.',
    isOpen: true,
  },
  {
    id: 'BR-001',
    code: 'BR001',
    name: 'เตือนใจ สาขาเมืองอุบลราชธานี',
    address: 'ถ.แจ้งสนิท ต.ในเมือง อ.เมือง จ.อุบลราชธานี',
    hours: '07:00 - 21:30 น.',
    distance: '2.8 กม.',
    isOpen: true,
  },
  {
    id: 'BR-002',
    code: 'BR002',
    name: 'เตือนใจ สาขาวารินชำราบ',
    address: 'ถ.สถลมาร์ค อ.วารินชำราบ จ.อุบลราชธานี',
    hours: '07:30 - 21:00 น.',
    distance: '5.4 กม.',
    isOpen: true,
  },
  {
    id: 'BR-003',
    code: 'BR003',
    name: 'เตือนใจ สาขาเดชอุดม',
    address: 'ถ.โชคชัย-เดชอุดม อ.เดชอุดม จ.อุบลราชธานี',
    hours: '07:30 - 20:30 น.',
    distance: '42 กม.',
    isOpen: true,
  },
];

export const PURCHASE_HISTORY_ITEMS: PurchaseHistoryItem[] = [
  {
    id: 'BL9991-261201-0001',
    date: '01 ธ.ค. 2569, 10:31 น.',
    branch: 'สาขาเวียงสระ (สำนักงานใหญ่)',
    posNo: 'POS# 9991',
    amount: '990.00 บาท',
    pointsEarned: '+39 แต้ม',
    itemsCount: '1 รายการ',
    paymentMethod: 'เงินสด',
    cashReceived: 1000,
    changeAmount: 10,
    cashier: 'แคชเชียร์ #01',
    subtotal: 990,
    discount: 0,
    netTotal: 990,
    pointsBefore: 5039,
    pointsEarnedNum: 39,
    pointsUsed: 0,
    pointsBalance: 5078,
    items: [
      { name: 'เข้ามุม 3 ชั้นพับสีธรรมชาติ', qty: 1, unitPrice: 990, totalPrice: 990 },
    ],
  },
  {
    id: 'BL9991-261125-0891',
    date: '25 พ.ย. 2569, 14:32 น.',
    branch: 'สาขาเวียงสระ (สำนักงานใหญ่)',
    posNo: 'POS# 9991',
    amount: '580.00 บาท',
    pointsEarned: '+23 แต้ม',
    itemsCount: '4 รายการ',
    paymentMethod: 'PromptPay QR',
    cashier: 'แคชเชียร์ #03',
    subtotal: 610,
    discount: 30,
    netTotal: 580,
    pointsBefore: 5016,
    pointsEarnedNum: 23,
    pointsUsed: 0,
    pointsBalance: 5039,
    items: [
      { name: 'ข้าวหอมมะลิ 100% ถุง 5 กก.', qty: 1, unitPrice: 245, totalPrice: 245 },
      { name: 'น้ำมันพืชปาล์ม 1 ลิตร', qty: 2, unitPrice: 52, totalPrice: 104 },
      { name: 'ไข่ไก่สด เบอร์ 2 แพ็ก 30 ฟอง', qty: 1, unitPrice: 145, totalPrice: 145 },
      { name: 'น้ำยาล้างจานสูตรเข้มข้น 750 มล.', qty: 2, unitPrice: 58, totalPrice: 116 },
    ],
  },
  {
    id: 'BL9992-261118-0744',
    date: '18 พ.ย. 2569, 11:15 น.',
    branch: 'สาขาตลาดสดเตือนใจ',
    posNo: 'POS# 9992',
    amount: '1,240.00 บาท',
    pointsEarned: '+49 แต้ม',
    itemsCount: '5 รายการ',
    paymentMethod: 'เงินสด',
    cashReceived: 1300,
    changeAmount: 60,
    cashier: 'แคชเชียร์ #02',
    subtotal: 1290,
    discount: 50,
    netTotal: 1240,
    pointsBefore: 4967,
    pointsEarnedNum: 49,
    pointsUsed: 0,
    pointsBalance: 5016,
    items: [
      { name: 'เนื้อหมูสันนอกสด 1 กก.', qty: 2, unitPrice: 185, totalPrice: 370 },
      { name: 'น้ำดื่มแพ็ก 12 ขวด (1.5 ลิตร)', qty: 3, unitPrice: 89, totalPrice: 267 },
      { name: 'ผงซักฟอกสูตรมาตรฐาน 2,700 กรัม', qty: 1, unitPrice: 215, totalPrice: 215 },
      { name: 'นมสดยูเอชที รสจืด แพ็ก 12 กล่อง', qty: 2, unitPrice: 149, totalPrice: 298 },
      { name: 'ผลไม้สดตามฤดูกาล (ส้มสายน้ำผึ้ง 2 กก.)', qty: 1, unitPrice: 140, totalPrice: 140 },
    ],
  },
];

export const REDEEM_REWARDS: RedeemRewardItem[] = [
  {
    id: 'RWD-01',
    image: '/images/rewards/reward-20.svg',
    title: 'ส่วนลดเงินสด 20 บาท',
    desc: 'ใช้เป็นส่วนลดท้ายบิลได้ทันที ไม่มีขั้นต่ำ',
    pointsCost: 200,
    tag: 'คุ้มสุด',
  },
  {
    id: 'RWD-02',
    image: '/images/rewards/reward-50.svg',
    title: 'ส่วนลดเงินสด 50 บาท',
    desc: 'ใช้เป็นส่วนลดท้ายบิลเมื่อช้อปครบ 200 บาท',
    pointsCost: 450,
    tag: 'แนะนำ',
  },
  {
    id: 'RWD-03',
    image: '/images/rewards/reward-bag.svg',
    title: 'ถุงผ้าลดโลกร้อน เตือนใจ',
    desc: 'รับของที่ระลึกที่จุดบริการลูกค้าทุกสาขา',
    pointsCost: 800,
    tag: 'ของพรีเมียม',
  },
];

export const NOTIFICATION_ITEMS: NotificationItem[] = [
  {
    id: 'NTF-01',
    title: 'คุณได้รับคูปองส่วนลด 50 บาทใหม่!',
    body: 'แตะดูคูปองและเปิดบาร์โค้ดใช้สิทธิ์ได้ที่เคาน์เตอร์ทุกสาขาถึง 31 ธ.ค. 69',
    time: '2 ชั่วโมงที่แล้ว',
    category: 'coupon',
    unread: true,
  },
  {
    id: 'NTF-02',
    title: 'ได้รับ +23 แต้ม จากการช้อปที่สาขาเวียงสระ (สำนักงานใหญ่)',
    body: 'เลขที่ใบเสร็จ BL9991-261125-0891 ยอดซื้อ 580.00 บาท',
    time: 'เมื่อวานนี้',
    category: 'points',
    unread: true,
    receiptId: 'BL9991-261125-0891',
  },
  {
    id: 'NTF-03',
    title: 'ศุกร์นี้ช้อปสุดคุ้ม รับแต้ม x2 เท่า',
    body: 'ช้อปครบ 300 บาทขึ้นไป สแกนบาร์โค้ดสมาชิกเพื่อรับแต้มคูณ 2 ทันที',
    time: '3 วันที่แล้ว',
    category: 'promo',
    unread: false,
  },
];
