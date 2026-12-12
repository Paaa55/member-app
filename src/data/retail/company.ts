import { DEMO_BRANCHES } from '@/data/demoBranches';
import { CompanyInfo } from '@/types/retail';

const ACTIVE_BRANCHES = DEMO_BRANCHES.filter((b) => b.isActive);

/**
 * Verified Southern Thailand provinces extracted from the repository's branch dataset.
 */
const VERIFIED_PROVINCES = [
  'สุราษฎร์ธานี',
  'นครศรีธรรมราช',
  'ชุมพร',
  'ระนอง',
  'พังงา',
  'กระบี่',
  'ภูเก็ต',
  'ตรัง',
  'พัทลุง',
];

/**
 * Corporate information grounded in verified repository data (receipts & branch catalog).
 * Editable overview copy is clearly marked for future corporate CMS replacement.
 */
export const TUENJAI_COMPANY_INFO: CompanyInfo = {
  legalNameTh: 'บริษัท เตือนใจพาณิชย์กรุ๊ป จำกัด',
  brandNameTh: 'เตือนใจพาณิชย์',
  brandNameEn: 'Tuenjai Panit Group',
  tagline: 'ครบดี ถูกดี คู่ชุมชน',
  headquartersAddress: '14/5 หมู่ที่ 8 ต.เวียงสระ อ.เวียงสระ จ.สุราษฎร์ธานี 84190',
  officePhone: '077-300117',
  callCenterPhone: '094-410-6555',
  branchCount: ACTIVE_BRANCHES.length,
  provinces: VERIFIED_PROVINCES,
  servicePillars: [
    {
      id: 'complete',
      title: 'ครบดี ทุกความต้องการ',
      description:
        'คัดสรรสินค้าอุปโภคบริโภค ของใช้ในบ้าน และสินค้าประจำวันที่จำเป็นสำหรับทุกครอบครัวในชุมชน',
    },
    {
      id: 'value',
      title: 'ถูกดี คุ้มค่าทุกวัน',
      description:
        'เน้นความคุ้มค่า โปรโมชั่นหมุนเวียน และสิทธิพิเศษสำหรับสมาชิก TJ Member ทุกการใช้จ่าย',
    },
    {
      id: 'community',
      title: 'คู่ชุมชนภาคใต้',
      description: `ให้บริการครอบคลุม ${ACTIVE_BRANCHES.length} สาขา ใน ${VERIFIED_PROVINCES.length} จังหวัดภาคใต้ ด้วยการดูแลที่เป็นกันเอง`,
    },
  ],
  aboutOverview: [
    'บริษัท เตือนใจพาณิชย์กรุ๊ป จำกัด มุ่งมั่นส่งมอบสินค้าคุณภาพในราคาที่เข้าถึงได้ภายใต้แนวคิด “ครบดี ถูกดี คู่ชุมชน” เพื่อตอบโจทย์การใช้ชีวิตประจำวันของลูกค้าและครอบครัวในพื้นที่ภาคใต้',
    'ควบคู่ไปกับการขยายการให้บริการหน้าร้าน เรายังพัฒนาระบบสมาชิกดิจิทัล TJ Member เพื่อให้ลูกค้าสะสมคะแนน รับคูปองส่วนลด และตรวจสอบสาขาใกล้บ้านได้อย่างสะดวกทุกวัน',
  ],
  aboutPlaceholderNote:
    'พื้นที่ข้อมูลองค์กร (ประวัติความเป็นมา วิสัยทัศน์ และรางวัลมาตรฐานองค์กร) พร้อมอัปเดตเพิ่มเติมจากข้อมูลทางการของบริษัท',
};
