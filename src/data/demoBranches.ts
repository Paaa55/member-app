import { Branch } from '@/types/branch';

const DEMO_TIMESTAMP = '2026-01-01T00:00:00.000Z';

/**
 * Isolated Demo Branches dataset for UI testing before real ERP/POS branch
 * master data is connected.
 *
 * Rules followed:
 * - Every record explicitly sets isDemo = true.
 * - Names, addresses, phone numbers, and test coordinates are strictly synthetic
 *   demo values and clearly labeled so they are never mistaken for real stores.
 * - Separated cleanly from real API data so switching to live database records
 *   requires zero UI refactoring.
 */
export const DEMO_BRANCHES: Branch[] = [
  {
    id: '00000000-0000-4000-8000-000000000101',
    branchCode: 'DEMO-01',
    name: 'เตือนใจ Demo สาขา 01 (จุดทดสอบกลาง)',
    address: '99/1 ถนนจำลอง โซนทดสอบกลาง (ข้อมูลจำลองสำหรับทดสอบระบบ)',
    latitude: 13.7563,
    longitude: 100.5018,
    phone: '02-000-0101',
    openingHours: 'ทุกวัน 07:00 - 21:00 น.',
    imageUrl: '/images/branches/demo-branch-1.svg',
    isActive: true,
    isDemo: true,
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_TIMESTAMP,
  },
  {
    id: '00000000-0000-4000-8000-000000000102',
    branchCode: 'DEMO-02',
    name: 'เตือนใจ Demo สาขา 02 (โซนทดสอบเหนือ)',
    address: '108/2 ถนนจำลอง โซนทดสอบเหนือ (ข้อมูลจำลองสำหรับทดสอบระบบ)',
    latitude: 13.7642,
    longitude: 100.5065,
    phone: '02-000-0102',
    openingHours: 'ทุกวัน 07:30 - 21:30 น.',
    imageUrl: '/images/branches/demo-branch-2.svg',
    isActive: true,
    isDemo: true,
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_TIMESTAMP,
  },
  {
    id: '00000000-0000-4000-8000-000000000103',
    branchCode: 'DEMO-03',
    name: 'เตือนใจ Demo สาขา 03 (โซนทดสอบตะวันออก)',
    address: '215/3 ถนนจำลอง โซนทดสอบตะวันออก (ข้อมูลจำลองสำหรับทดสอบระบบ)',
    latitude: 13.7518,
    longitude: 100.5214,
    phone: '02-000-0103',
    openingHours: 'ทุกวัน 07:00 - 22:00 น.',
    imageUrl: '/images/branches/demo-branch-3.svg',
    isActive: true,
    isDemo: true,
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_TIMESTAMP,
  },
  {
    id: '00000000-0000-4000-8000-000000000104',
    branchCode: 'DEMO-04',
    name: 'เตือนใจ Demo สาขา 04 (โซนทดสอบใต้)',
    address: '320/4 ถนนจำลอง โซนทดสอบใต้ (ข้อมูลจำลองสำหรับทดสอบระบบ)',
    latitude: 13.7365,
    longitude: 100.4952,
    phone: '02-000-0104',
    openingHours: 'ทุกวัน 08:00 - 20:30 น.',
    imageUrl: '/images/branches/demo-branch-4.svg',
    isActive: true,
    isDemo: true,
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_TIMESTAMP,
  },
  {
    id: '00000000-0000-4000-8000-000000000105',
    branchCode: 'DEMO-05',
    name: 'เตือนใจ Demo สาขา 05 (โซนทดสอบตะวันตก)',
    address: '450/5 ถนนจำลอง โซนทดสอบตะวันตก (ข้อมูลจำลองสำหรับทดสอบระบบ)',
    latitude: 13.7604,
    longitude: 100.4712,
    phone: '02-000-0105',
    openingHours: 'ทุกวัน 07:00 - 21:00 น.',
    imageUrl: '/images/branches/demo-branch-5.svg',
    isActive: true,
    isDemo: true,
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_TIMESTAMP,
  },
];

/** Default center coordinate for initial Demo map framing before geolocation resolves */
export const DEFAULT_MAP_CENTER: [number, number] = [100.5018, 13.7563];
