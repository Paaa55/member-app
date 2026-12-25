'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLiff } from '@/providers/LiffProvider';
import { Member } from '@/types/member';
import {
  BIRTHDAY_COUPON,
  CouponItem,
  NOTIFICATION_ITEMS,
  PromoItem,
} from '@/data/memberCatalog';
import { getBirthdayStatus } from '@/lib/formatters';
import { ApiError, getApiBaseUrl } from '@/services/apiClient';
import { fetchPublicCoupons, mapCmsCouponToMiniApp } from '@/services/cmsApi';
import {
  authenticateWithLine,
  fetchCurrentMember,
  updateCurrentMemberName,
} from '@/services/authApi';
import { syncBffSessionFromAccessToken } from '@/services/sessionApi';
import DashboardHeader from '@/components/layout/DashboardHeader';
import BottomNav, { MainTabId } from '@/components/layout/BottomNav';
import {
  LoadingView,
  LoginPromptView,
  RegistrationRequiredView,
  ApiErrorView,
} from '@/components/states/StateViews';
import LiquidSplashReveal from '@/components/states/LiquidSplashReveal';
import MembershipCard from '@/features/membership/MembershipCard';
import ScannerModal from '@/features/membership/ScannerModal';
import HomeSubMenu from '@/features/home/HomeSubMenu';
import PromoSection from '@/features/home/PromoSection';
import CouponSection from '@/features/coupons/CouponSection';
import CouponBarcodeModal from '@/features/coupons/CouponBarcodeModal';
import CouponsTab from '@/features/coupons/CouponsTab';
import PointsTab from '@/features/points/PointsTab';
import NotificationsTab from '@/features/notifications/NotificationsTab';
import ProfileTab from '@/features/profile/ProfileTab';
import BirthdayBanner from '@/features/birthday/BirthdayBanner';
import HappyBirthdayModal from '@/features/birthday/HappyBirthdayModal';
import NearbyBranchesView from '@/features/branches/NearbyBranchesView';

export default function MemberDashboardView() {
  const {
    loading,
    error,
    isLoggedIn,
    isInClient,
    idToken,
    user,
    login,
    relogin,
    accessToken,
    setRegistrationToken,
    setAccessToken,
  } = useLiff();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [member, setMember] = useState<Member | null>(null);
  const [registrationRequired, setRegistrationRequired] = useState(false);
  const [apiError, setApiError] = useState('');
  const [requiresRelogin, setRequiresRelogin] = useState(false);

  // Navigation & Modals
  const [activeTab, setActiveTab] = useState<MainTabId>('home');
  const [showBranches, setShowBranches] = useState(false);
  const [isScannerModalOpen, setIsScannerModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<PromoItem | null>(null);
  const [showAllPromos, setShowAllPromos] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<CouponItem | null>(null);
  const [readNotifIds, setReadNotifIds] = useState<string[]>([]);
  const [isHbdModalOpen, setIsHbdModalOpen] = useState(false);
  const [isHbdPreview, setIsHbdPreview] = useState(false);
  const [showLiquidReveal, setShowLiquidReveal] = useState(true);
  const [liquidRevealKey, setLiquidRevealKey] = useState(0);
  const [liveCoupons, setLiveCoupons] = useState<CouponItem[]>([]);
  const [isCouponsLoading, setIsCouponsLoading] = useState<boolean>(() => Boolean(getApiBaseUrl()));

  const userPictureUrl = user?.pictureUrl ?? null;

  // Fetch live CMS coupons once for BottomNav badge, Home CouponSection, and CouponsTab
  useEffect(() => {
    if (!getApiBaseUrl()) return;
    const controller = new AbortController();
    void fetchPublicCoupons(controller.signal)
      .then((items) => {
        if (!controller.signal.aborted) {
          setLiveCoupons(items.map(mapCmsCouponToMiniApp));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsCouponsLoading(false);
        }
      });
    return () => controller.abort();
  }, []);

  // Authenticate and load member data
  const authenticate = useCallback(async (isManualRefresh = false) => {
    if (!idToken) return;

    if (isManualRefresh) {
      setIsRefreshing(true);
    }

    setApiError('');
    setRequiresRelogin(false);
    if (!isManualRefresh) {
      setMember(null);
    }
    setRegistrationRequired(false);

    try {
      const loginData = await authenticateWithLine(idToken);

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
      // Silently establish HttpOnly __Host-tj_session & __Host-tj_avatar cookies for Retail
      void syncBffSessionFromAccessToken(loginData.accessToken, userPictureUrl).catch(() => {});

      const profileData = await fetchCurrentMember(loginData.accessToken);
      setMember(profileData);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401 && !isInClient) {
        setRequiresRelogin(true);
      }
      setApiError(
        err instanceof Error ? err.message : 'Something went wrong'
      );
    } finally {
      setIsRefreshing(false);
    }
  }, [idToken, isInClient, userPictureUrl, setAccessToken, setRegistrationToken]);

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

  const memberId = member?.id ?? null;
  const memberBirthDate = member?.birthDate ?? null;

  // Sync LINE MINI App native top navbar title with the active screen via document.title
  useEffect(() => {
    let pageTitle = 'เตือนใจ Member';

    if (memberId) {
      if (showBranches) {
        pageTitle = 'เตือนใจใกล้ฉัน';
      } else {
        const tabTitles: Record<MainTabId, string> = {
          home: 'หน้าหลัก',
          coupons: 'คูปอง',
          points: 'คะแนนสะสม',
          notifications: 'แจ้งเตือน',
          profile: 'โปรไฟล์',
        };
        pageTitle = tabTitles[activeTab];
      }
    } else if (registrationRequired) {
      pageTitle = 'สมัครสมาชิก';
    } else if (!loading && !isLoggedIn) {
      pageTitle = 'เข้าสู่ระบบ';
    }

    document.title = pageTitle;
  }, [memberId, activeTab, showBranches, registrationRequired, loading, isLoggedIn]);

  // Detect Birthday / Preview query (?hbd=1 or ?previewHbd=1) and trigger celebration pop-up once per year
  useEffect(() => {
    if (!memberId) return;

    const params = new URLSearchParams(window.location.search);
    const previewMode = params.get('hbd') === '1' || params.get('previewHbd') === '1';

    queueMicrotask(() => {
      setIsHbdPreview(previewMode);

      if (previewMode) {
        setIsHbdModalOpen(true);
        return;
      }

      const status = getBirthdayStatus(memberBirthDate);
      if (status.isBirthdayToday) {
        const seenKey = `tj_hbd_seen_${memberId}_${status.currentYear}`;
        try {
          if (!localStorage.getItem(seenKey)) {
            localStorage.setItem(seenKey, '1');
            setIsHbdModalOpen(true);
          }
        } catch {
          setIsHbdModalOpen(true);
        }
      }
    });
  }, [memberId, memberBirthDate]);

  const handleUpdateMemberName = useCallback(
    async (newName: string) => {
      const trimmed = newName.trim();
      if (!trimmed) {
        throw new Error('กรุณาระบุชื่อ - นามสกุล');
      }

      if (accessToken) {
        try {
          const updated = await updateCurrentMemberName(accessToken, trimmed);
          setMember((prev) =>
            prev ? { ...prev, ...updated, name: trimmed } : prev
          );
          return;
        } catch (err) {
          if (err instanceof ApiError) {
            if (err.status !== 0 && err.status !== 404 && err.status !== 405) {
              throw new Error(err.message || 'ไม่สามารถบันทึกชื่อสมาชิกได้');
            }
          } else if (err instanceof Error && !err.message.includes('fetch')) {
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
    return (
      <ApiErrorView
        message={`LIFF Error: ${error}`}
        onRetry={() => window.location.reload()}
      />
    );
  }

  // Initial LIFF loading
  if (loading) {
    return <LoadingView statusText="กำลังเชื่อมต่อระบบ LINE" />;
  }

  // Not logged in to LINE
  if (!isLoggedIn) {
    return <LoginPromptView onLogin={() => login()} />;
  }

  // Logged in to LINE, but ID Token is unavailable (e.g. missing openid scope or expired session)
  if (!idToken) {
    return (
      <ApiErrorView
        message="ไม่พบ LINE ID Token (โปรดตรวจสอบสิทธิ์ openid ใน LINE Developers หรือเข้าสู่ระบบใหม่อีกครั้ง)"
        onRetry={() => relogin()}
      />
    );
  }

  // API error
  if (apiError && !member) {
    return (
      <ApiErrorView
        message={apiError}
        onRetry={() => (requiresRelogin ? relogin() : authenticate(false))}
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

  // Fetching member profile from backend
  if (!member) {
    return <LoadingView statusText="กำลังเตรียมบัตรสมาชิกเตือนใจ" />;
  }

  const unreadCount = NOTIFICATION_ITEMS.filter(
    (item) => item.unread && !readNotifIds.includes(item.id)
  ).length;

  const birthdayStatus = getBirthdayStatus(member.birthDate);
  const showBirthdayBanner =
    birthdayStatus.isBirthdayToday || birthdayStatus.isBirthMonth || isHbdPreview;

  return (
    <main className="min-h-screen tj-page-bg text-[#112418] pb-[calc(4.75rem+env(safe-area-inset-bottom))] selection:bg-[#04A148]/20">
      {/* Green Liquid Absorb Transition from LoadingView into the Brand Icon */}
      {showLiquidReveal && (
        <LiquidSplashReveal
          key={liquidRevealKey}
          onComplete={() => setShowLiquidReveal(false)}
        />
      )}

      {/* Pinned Top Navbar */}
      <DashboardHeader
        isRefreshing={isRefreshing}
        onRefresh={() => authenticate(true)}
      />

      <div className="max-w-md mx-auto px-4 pt-3.5">
        {/* TAB: HOME */}
        {activeTab === 'home' && !showBranches && (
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
              onOpenBranches={() => {
                setShowBranches(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 2.5 Non-blocking Birthday / Birth-Month Banner (Option 3) */}
            {showBirthdayBanner && (
              <BirthdayBanner
                memberName={member.name}
                isBirthdayToday={birthdayStatus.isBirthdayToday || isHbdPreview}
                onOpenCelebration={() => setIsHbdModalOpen(true)}
              />
            )}

            {/* 3. Promotions & Privileges (Image-only horizontal swipe + detail + view all) */}
            <PromoSection
              selectedPromo={selectedPromo}
              onSelectPromo={setSelectedPromo}
              showAllPromos={showAllPromos}
              onToggleShowAll={setShowAllPromos}
            />

            {/* 4. Coupons (Visual coupon images -> fullscreen image + barcode on tap, max 3 on Home) */}
            <CouponSection
              coupons={liveCoupons}
              isLoading={isCouponsLoading}
              maxItems={3}
              onSelectCoupon={(coupon) => setSelectedCoupon(coupon)}
              onViewAllCoupons={() => setActiveTab('coupons')}
            />
          </>
        )}

        {/* SUB-PAGE: NEARBY BRANCHES (Switches cleanly inside dashboard shell like CouponsTab) */}
        {activeTab === 'home' && showBranches && (
          <NearbyBranchesView embedded />
        )}

        {/* TAB: COUPONS */}
        {activeTab === 'coupons' && (
          <CouponsTab
            coupons={liveCoupons}
            isLoading={isCouponsLoading}
            onSelectCoupon={(coupon) => setSelectedCoupon(coupon)}
          />
        )}

        {/* TAB: POINTS */}
        {activeTab === 'points' && <PointsTab member={member} />}

        {/* TAB: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <NotificationsTab
            readIds={readNotifIds}
            onMarkRead={(id) =>
              setReadNotifIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
            }
            onOpenCoupons={() => setActiveTab('coupons')}
          />
        )}

        {/* TAB: PROFILE (Member Info is nested inside and requires tap to view) */}
        {activeTab === 'profile' && (
          <ProfileTab
            member={member}
            linePictureUrl={user?.pictureUrl}
            lineDisplayName={user?.displayName}
            onOpenScanner={() => setIsScannerModalOpen(true)}
            onRefresh={() => authenticate(true)}
            onUpdateMemberName={handleUpdateMemberName}
            isRefreshing={isRefreshing}
            onReplaySplash={() => {
              setShowBranches(false);
              setActiveTab('home');
              window.scrollTo({ top: 0 });
              setLiquidRevealKey((k) => k + 1);
              setShowLiquidReveal(true);
            }}
            onPreviewBirthday={() => {
              setIsHbdPreview(true);
              setIsHbdModalOpen(true);
            }}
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

        {/* Happy Birthday Celebration Modal (Option 1) */}
        <HappyBirthdayModal
          isOpen={isHbdModalOpen}
          memberName={member.name}
          linePictureUrl={user?.pictureUrl}
          isBirthdayToday={birthdayStatus.isBirthdayToday || isHbdPreview}
          onClose={() => setIsHbdModalOpen(false)}
          onClaimGift={() => {
            setIsHbdModalOpen(false);
            setSelectedCoupon(BIRTHDAY_COUPON);
          }}
        />
      </div>

      {/* Fixed Bottom Main Navigation */}
      <BottomNav
        activeTab={showBranches ? null : activeTab}
        onChangeTab={(tab) => {
          setShowBranches(false);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        profilePictureUrl={user?.pictureUrl}
        memberName={member.name}
        couponCount={isCouponsLoading ? 0 : liveCoupons.length}
        unreadNotifications={unreadCount}
      />
    </main>
  );
}
