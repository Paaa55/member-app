'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLiff } from '../components/LiffProvider';
import { Member, LineLoginResponse } from '../types/member';
import { COUPON_ITEMS, CouponItem, NOTIFICATION_ITEMS, PromoItem } from '../data/memberCatalog';
import MembershipCard from '../components/MembershipCard';
import HomeSubMenu from '../components/HomeSubMenu';
import PromoSection from '../components/PromoSection';
import CouponSection from '../components/CouponSection';
import CouponBarcodeModal from '../components/CouponBarcodeModal';
import ScannerModal from '../components/ScannerModal';
import DashboardHeader from '../components/DashboardHeader';
import BottomNav, { MainTabId } from '../components/BottomNav';
import {
  CouponsTabView,
  NotificationsTabView,
  PointsTabView,
  ProfileTabView,
} from '../components/MemberTabs';
import {
  LoadingView,
  LoginPromptView,
  RegistrationRequiredView,
  ApiErrorView,
} from '../components/StateViews';

export default function LiffTestPage() {
  const {
    loading,
    error,
    isLoggedIn,
    idToken,
    user,
    login,
    accessToken,
    setRegistrationToken,
    setAccessToken,
  } = useLiff();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [member, setMember] = useState<Member | null>(null);
  const [registrationRequired, setRegistrationRequired] = useState(false);
  const [apiError, setApiError] = useState('');

  // Navigation & Modals
  const [activeTab, setActiveTab] = useState<MainTabId>('home');
  const [isScannerModalOpen, setIsScannerModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<PromoItem | null>(null);
  const [showAllPromos, setShowAllPromos] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<CouponItem | null>(null);
  const [readNotifIds, setReadNotifIds] = useState<string[]>([]);

  // Authenticate and load member data
  const authenticate = useCallback(async (isManualRefresh = false) => {
    if (!idToken) return;

    if (isManualRefresh) {
      setIsRefreshing(true);
    }

    setApiError('');
    if (!isManualRefresh) {
      setMember(null);
    }
    setRegistrationRequired(false);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '');

      if (!baseUrl) {
        throw new Error('Missing NEXT_PUBLIC_API_BASE_URL');
      }

      const loginResponse = await fetch(`${baseUrl}/api/auth/line`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
      });

      const loginData = (await loginResponse.json()) as LineLoginResponse;

      if (!loginResponse.ok) {
        throw new Error(loginData.message || 'LINE authentication failed');
      }

      if (!loginData.isRegistered) {
        if (loginData.registrationToken) {
          setRegistrationToken(loginData.registrationToken);
        }
        setRegistrationRequired(true);
        return;
      }

      if (!loginData.accessToken) {
        throw new Error('Access Token not found');
      }

      setAccessToken(loginData.accessToken);

      const profileResponse = await fetch(`${baseUrl}/api/auth/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${loginData.accessToken}`,
        },
      });

      const profileData = await profileResponse.json();

      if (!profileResponse.ok) {
        throw new Error(profileData.message || 'Cannot load member profile');
      }

      setMember(profileData as Member);
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : 'Something went wrong'
      );
    } finally {
      setIsRefreshing(false);
    }
  }, [idToken, setAccessToken, setRegistrationToken]);

  useEffect(() => {
    let ignore = false;
    if (loading || !isLoggedIn || !idToken) return;

    queueMicrotask(() => {
      if (!ignore) {
        void authenticate(false);
      }
    });

    return () => {
      ignore = true;
    };
  }, [loading, isLoggedIn, idToken, authenticate]);

  const handleUpdateMemberName = useCallback(
    async (newName: string) => {
      const trimmed = newName.trim();
      if (!trimmed) {
        throw new Error('กรุณาระบุชื่อ - นามสกุล');
      }

      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '');
      if (baseUrl && accessToken) {
        try {
          const res = await fetch(`${baseUrl}/api/auth/me`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ name: trimmed }),
          });

          if (res.ok) {
            const updated = await res.json();
            setMember((prev) =>
              prev ? { ...prev, ...(updated as Partial<Member>), name: trimmed } : prev
            );
            return;
          }

          if (res.status !== 404 && res.status !== 405) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'ไม่สามารถบันทึกชื่อสมาชิกได้');
          }
        } catch (err) {
          if (err instanceof Error && !err.message.includes('fetch')) {
            throw err;
          }
        }
      }

      // Update local state gracefully when backend PATCH endpoint is not yet enabled
      setMember((prev) => (prev ? { ...prev, name: trimmed } : prev));
    },
    [accessToken]
  );

  // LIFF initialization error
  if (error) {
    return <ApiErrorView message={`LIFF Error: ${error}`} />;
  }

  // Unified single-stage loading view (no jarring jump between LIFF init and member fetch)
  if (loading || (isLoggedIn && !member && !apiError && !registrationRequired)) {
    return (
      <LoadingView
        statusText={
          loading ? 'กำลังเชื่อมต่อระบบ LINE...' : 'กำลังเตรียมบัตรสมาชิกเตือนใจ...'
        }
      />
    );
  }

  // Not logged in to LINE
  if (!isLoggedIn) {
    return <LoginPromptView onLogin={login} />;
  }

  // API error
  if (apiError && !member) {
    return (
      <ApiErrorView
        message={apiError}
        onRetry={() => authenticate(false)}
      />
    );
  }

  // LINE account verified, but not yet registered as a member
  if (registrationRequired) {
    return (
      <RegistrationRequiredView
        displayName={user?.displayName}
        pictureUrl={user?.pictureUrl}
      />
    );
  }

  if (!member) {
    return <LoadingView statusText="กำลังเตรียมบัตรสมาชิกเตือนใจ..." />;
  }

  const unreadCount = NOTIFICATION_ITEMS.filter(
    (item) => item.unread && !readNotifIds.includes(item.id)
  ).length;

  return (
    <main className="min-h-screen tj-page-bg text-[#112418] pb-[calc(4.75rem+env(safe-area-inset-bottom))] selection:bg-[#04A148]/20">
      {/* Pinned Top Navbar */}
      <DashboardHeader
        branchName={member.homeBranchCode ? `สาขา ${member.homeBranchCode}` : 'สาขาสำนักงานใหญ่'}
        isRefreshing={isRefreshing}
        onRefresh={() => authenticate(true)}
      />

      <div className="max-w-md mx-auto px-4 pt-3.5">
        {/* TAB: HOME */}
        {activeTab === 'home' && (
          <>
            {/* 1. Barcode-only Membership Card */}
            <MembershipCard
              member={member}
              linePictureUrl={user?.pictureUrl}
              lineDisplayName={user?.displayName}
              onExpandScanner={() => setIsScannerModalOpen(true)}
            />

            {/* 2. Sub-menu (โปรโมชั่น, ภารกิจสะสม, เตือนใจใกล้ฉัน, ประวัติการซื้อ, แลกแต้ม) */}
            <HomeSubMenu
              member={member}
              onOpenAllPromos={() => setShowAllPromos(true)}
            />

            {/* 3. Promotions & Privileges (Image-only horizontal swipe + detail + view all) */}
            <PromoSection
              selectedPromo={selectedPromo}
              onSelectPromo={setSelectedPromo}
              showAllPromos={showAllPromos}
              onToggleShowAll={setShowAllPromos}
            />

            {/* 4. Coupons (Visual coupon images -> fullscreen image + barcode on tap) */}
            <CouponSection
              onSelectCoupon={(coupon) => setSelectedCoupon(coupon)}
              onViewAllCoupons={() => setActiveTab('coupons')}
            />
          </>
        )}

        {/* TAB: COUPONS */}
        {activeTab === 'coupons' && (
          <CouponsTabView onSelectCoupon={(coupon) => setSelectedCoupon(coupon)} />
        )}

        {/* TAB: POINTS */}
        {activeTab === 'points' && <PointsTabView member={member} />}

        {/* TAB: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <NotificationsTabView
            readIds={readNotifIds}
            onMarkRead={(id) =>
              setReadNotifIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
            }
            onOpenCoupons={() => setActiveTab('coupons')}
          />
        )}

        {/* TAB: PROFILE (Member Info is nested inside and requires tap to view) */}
        {activeTab === 'profile' && (
          <ProfileTabView
            member={member}
            linePictureUrl={user?.pictureUrl}
            lineDisplayName={user?.displayName}
            onOpenScanner={() => setIsScannerModalOpen(true)}
            onRefresh={() => authenticate(true)}
            onUpdateMemberName={handleUpdateMemberName}
            isRefreshing={isRefreshing}
          />
        )}

        {/* Fullscreen Barcode Scanner Modal */}
        <ScannerModal
          isOpen={isScannerModalOpen}
          onClose={() => setIsScannerModalOpen(false)}
          member={member}
          linePictureUrl={user?.pictureUrl}
        />

        {/* Fullscreen Coupon Image + Barcode Modal */}
        <CouponBarcodeModal
          coupon={selectedCoupon}
          onClose={() => setSelectedCoupon(null)}
        />
      </div>

      {/* Fixed Bottom Main Navigation */}
      <BottomNav
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        profilePictureUrl={user?.pictureUrl}
        memberName={member.name}
        couponCount={COUPON_ITEMS.length}
        unreadNotifications={unreadCount}
      />
    </main>
  );
}
