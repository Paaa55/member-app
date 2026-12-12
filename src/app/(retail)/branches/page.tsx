import type { Metadata } from 'next';
import NearbyBranchesView from '@/features/branches/NearbyBranchesView';

export const metadata: Metadata = {
  title: 'ค้นหาสาขาเตือนใจใกล้ฉัน',
  description:
    'ค้นหาสาขาเตือนใจพาณิชย์ใกล้ตำแหน่งปัจจุบันของคุณ ครอบคลุม 36 สาขา 9 จังหวัดภาคใต้ พร้อมแผนที่และเส้นทางนำทาง',
};

export default function BranchesPage() {
  return <NearbyBranchesView layout="retail" />;
}
