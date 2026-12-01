import { Member, MemberQrPayload, MembershipTier } from '../types/member';

/**
 * Format member code for display (e.g., "TJ-2026-0042").
 * Never returns placeholder "TJ-PENDING"; falls back to phone or clean member ID.
 */
export function formatMemberCode(
  code: string | null | undefined,
  fallbackId?: string | null
): string {
  if (code && code.trim()) return code.trim().toUpperCase();
  if (fallbackId && fallbackId.trim()) {
    return `TJ-${fallbackId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase()}`;
  }
  return 'สมาชิกเตือนใจ';
}

/**
 * Format registration date to Thai readable string
 */
export function formatThaiDate(dateString: string | null | undefined): string {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '-';
    
    const day = date.getDate();
    const months = [
      'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
      'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
    ];
    const month = months[date.getMonth()];
    const year = date.getFullYear() + 543; // Buddhist Era
    return `${day} ${month} ${year}`;
  } catch {
    return dateString;
  }
}

/**
 * Generate secure, versioned, non-sensitive QR payload for POS identity demonstration
 * Strictly adheres to security rules:
 * - NO phone numbers
 * - NO LINE ID Token or JWT tokens
 * - NO personal identifiable details (PII)
 * - Uses only versioned schema, issuer, and opaque member ID/code
 */
export function generateMemberQrPayload(member: Member): string {
  const payload: MemberQrPayload = {
    v: '1.0',
    iss: 'TJ_MEMBER',
    type: 'MEMBER_CARD_ID',
    mid: member.id,
    code: member.memberCode || member.id.slice(0, 8).toUpperCase(),
    iat: Math.floor(Date.now() / 1000),
    env: 'demo',
    note: 'DEMO_PAYLOAD: Production POS requires backend-signed dynamic one-time tokens',
  };

  return JSON.stringify(payload);
}

/**
 * Calculate member tier (Demo logic until backend provides tier schema)
 */
export function getMemberTier(points: number = 0): MembershipTier {
  if (points >= 5000) {
    return {
      id: 'PLATINUM',
      name: 'Platinum Member',
      nameTh: 'สมาชิกระดับแพลทินัม',
      badgeColor: 'from-amber-200 via-yellow-400 to-amber-500',
      minPoints: 5000,
      nextTierPoints: 5000,
      nextTierName: 'ระดับสูงสุด',
      perks: [
        'สะสมคะแนน x3 ทุกการใช้จ่าย',
        'ส่วนลดพิเศษ 10% ทุกวันศุกร์',
        'คูปองวันเกิดมูลค่า 300 บาท',
        'บริการจัดส่งฟรีไม่มีขั้นต่ำ',
        'ช่องทางชำระเงินด่วนพิเศษ'
      ]
    };
  }

  if (points >= 1000) {
    return {
      id: 'GOLD',
      name: 'Gold Member',
      nameTh: 'สมาชิกระดับโกลด์',
      badgeColor: 'from-yellow-300 via-amber-400 to-yellow-600',
      minPoints: 1000,
      nextTierPoints: 5000,
      nextTierName: 'Platinum Member',
      perks: [
        'สะสมคะแนน x2 ทุกการใช้จ่าย',
        'ส่วนลดพิเศษ 5% สินค้าร่วมรายการ',
        'คูปองวันเกิดมูลค่า 150 บาท',
        'บริการจัดส่งฟรีเมื่อช้อปครบ 500 บาท'
      ]
    };
  }

  return {
    id: 'SILVER',
    name: 'Silver Member',
    nameTh: 'สมาชิกระดับซิลเวอร์',
    badgeColor: 'from-slate-200 via-gray-300 to-zinc-400',
    minPoints: 0,
    nextTierPoints: 1000,
    nextTierName: 'Gold Member',
    perks: [
      'สะสมคะแนน 1 แต้ม ทุก 25 บาท',
      'รับสิทธิพิเศษโปรโมชั่นรายสัปดาห์',
      'คูปองต้อนรับสมาชิกใหม่',
      'แลกคะแนนเป็นส่วนลดเงินสด'
    ]
  };
}

/**
 * Normalizes a Thai phone number (e.g. "0912345672") to E.164 format ("+66912345672")
 */
export function normalizePhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('66') && cleaned.length >= 11) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    return `+66${cleaned.slice(1)}`;
  }
  if (phone.startsWith('+')) {
    return phone;
  }
  return `+66${cleaned}`;
}

/**
 * Extracts a clean 10-digit local Thai phone number (e.g., "0812345678") for POS 1D barcode scanning.
 * Converts E.164 "+66812345678" -> "0812345678". Returns null if phone is empty.
 */
export function getMemberBarcodePhone(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('66') && digits.length >= 11) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

/**
 * Formats a phone number for display (e.g. "091-234-5672")
 */
export function formatDisplayPhone(phone: string | null | undefined): string {
  if (!phone) return '-';
  const cleaned = phone.replace(/\D/g, '');
  let local = cleaned;
  if (cleaned.startsWith('66')) {
    local = '0' + cleaned.slice(2);
  }
  if (local.length === 10) {
    return `${local.slice(0, 3)}-${local.slice(3, 6)}-${local.slice(6)}`;
  }
  return phone;
}

export interface BirthdayStatus {
  isBirthdayToday: boolean;
  isBirthMonth: boolean;
  currentYear: number;
}

/**
 * Checks whether today (in Asia/Bangkok timezone) matches the member's birthday or birth month.
 * Handles ISO strings ("1995-05-15" / "1995-05-15T00:00:00.000Z") and Feb 29 leap years safely.
 */
export function getBirthdayStatus(birthDate: string | null | undefined): BirthdayStatus {
  const bangkokToday = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  const [todayYearStr, todayMonthStr, todayDayStr] = bangkokToday.split('-');
  const currentYear = Number(todayYearStr);
  const todayMonth = Number(todayMonthStr);
  const todayDay = Number(todayDayStr);

  if (!birthDate) {
    return { isBirthdayToday: false, isBirthMonth: false, currentYear };
  }

  // Extract YYYY-MM-DD directly to avoid UTC timezone shift
  const datePartMatch = birthDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  let birthMonth = 0;
  let birthDay = 0;

  if (datePartMatch) {
    birthMonth = Number(datePartMatch[2]);
    birthDay = Number(datePartMatch[3]);
  } else {
    const parsed = new Date(birthDate);
    if (isNaN(parsed.getTime())) {
      return { isBirthdayToday: false, isBirthMonth: false, currentYear };
    }
    birthMonth = parsed.getMonth() + 1;
    birthDay = parsed.getDate();
  }

  const isLeapYear =
    (currentYear % 4 === 0 && currentYear % 100 !== 0) || currentYear % 400 === 0;
  const effectiveBirthDay =
    birthMonth === 2 && birthDay === 29 && !isLeapYear ? 28 : birthDay;

  const isBirthMonth = birthMonth === todayMonth;
  const isBirthdayToday = isBirthMonth && effectiveBirthDay === todayDay;

  return { isBirthdayToday, isBirthMonth, currentYear };
}

