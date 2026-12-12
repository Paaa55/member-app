import type { Metadata } from 'next';
import OnboardingPreviewHub from '@/features/preview/OnboardingPreviewHub';

export const metadata: Metadata = {
  title: 'พรีวิวหน้าสมัครสมาชิก',
  description: 'หน้าทดสอบ UI ขั้นตอนการสมัครสมาชิก เตือนใจ Member',
};

export default function OnboardingPreviewPage() {
  return <OnboardingPreviewHub />;
}
