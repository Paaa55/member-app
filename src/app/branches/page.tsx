import type { Metadata } from 'next';
import NearbyBranchesView from '@/features/branches/NearbyBranchesView';

export const metadata: Metadata = {
  title: 'เตือนใจใกล้ฉัน',
  description: 'ค้นหาสาขาเตือนใจใกล้ตำแหน่งปัจจุบันของคุณ พร้อมแผนที่และเส้นทางนำทาง',
};

export default function BranchesPage() {
  return <NearbyBranchesView />;
}
