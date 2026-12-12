import MemberDashboardView from '@/features/member-dashboard/MemberDashboardView';

/**
 * Legacy compatibility route (`/liff-test`).
 * Preserves existing bookmarks, Rich Menu URLs, and OAuth callbacks while `/miniapp/member` is rolled out.
 */
export default function LegacyLiffTestPage() {
  return <MemberDashboardView />;
}
