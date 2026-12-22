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
