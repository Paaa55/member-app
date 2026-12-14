import type { Metadata } from 'next';
import RetailRegisterView from '@/features/retail/auth/RetailRegisterView';

export const metadata: Metadata = {
  title: 'เข้าสู่ระบบ / สมัครสมาชิก TJ Member | เตือนใจพาณิชย์',
  description:
    'เข้าสู่ระบบหรือสมัครสมาชิก TJ Member ผ่านเว็บไซต์เตือนใจพาณิชย์ด้วย LINE หรือเบอร์โทรศัพท์ พร้อมสะสมแต้มและสิทธิพิเศษทุกสาขา',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RetailRegisterPage() {
  return <RetailRegisterView />;
}
