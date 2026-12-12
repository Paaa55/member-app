'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import WelcomeView from '@/features/register/WelcomeView';
import { MINIAPP_ROUTES } from '@/lib/routes';
import {
  LoginPromptView,
  RegistrationRequiredView,
} from '@/components/states/StateViews';
import LineRegisterView from '@/features/register/LineRegisterView';
import PhoneRegisterView from '@/features/register/PhoneRegisterView';
import { IconClose } from '@/components/ui/Icons';

type PreviewScreenId =
  | 'welcome'
  | 'login'
  | 'unregistered'
  | 'line-form'
  | 'line-otp'
  | 'line-success'
  | 'phone-phone'
  | 'phone-otp'
  | 'phone-profile'
  | 'phone-completed';

const PREVIEW_SCREENS: { id: PreviewScreenId; label: string }[] = [
  { id: 'welcome', label: 'หน้าต้อนรับ' },
  { id: 'login', label: 'เข้าสู่ระบบ LINE' },
  { id: 'unregistered', label: 'ยังไม่ผูกสมาชิก' },
  { id: 'line-form', label: 'LINE · ฟอร์ม' },
  { id: 'line-otp', label: 'LINE · OTP' },
  { id: 'line-success', label: 'LINE · สำเร็จ' },
  { id: 'phone-phone', label: 'เบอร์โทร · กรอกเบอร์' },
  { id: 'phone-otp', label: 'เบอร์โทร · OTP' },
  { id: 'phone-profile', label: 'เบอร์โทร · ข้อมูล' },
  { id: 'phone-completed', label: 'เบอร์โทร · สำเร็จ' },
];

interface OnboardingPreviewHubProps {
  displayName?: string;
  pictureUrl?: string;
  onClose?: () => void;
}

export default function OnboardingPreviewHub({
  displayName,
  pictureUrl,
  onClose,
}: OnboardingPreviewHubProps) {
  const router = useRouter();
  const [activeScreen, setActiveScreen] = useState<PreviewScreenId>('welcome');
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);

  const handleClose = () => {
    if (onClose) {
      onClose();
      return;
    }
    router.push(MINIAPP_ROUTES.MEMBER);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onClose) onClose();
        else router.push(MINIAPP_ROUTES.MEMBER);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, router]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="พรีวิวหน้าสมัครสมาชิก"
      className="fixed inset-0 z-50 bg-[#F2F7F4] overflow-y-auto overscroll-contain"
    >
      {/* Active Onboarding Screen (100% Real UI Components, no extra bottom padding forcing scroll) */}
      <div className="w-full min-h-dvh">
        {activeScreen === 'welcome' && <WelcomeView />}

        {activeScreen === 'login' && (
          <LoginPromptView onLogin={() => setActiveScreen('unregistered')} />
        )}

        {activeScreen === 'unregistered' && (
          <RegistrationRequiredView
            displayName={displayName || 'สมชาย ใจดี (ตัวอย่าง)'}
            pictureUrl={pictureUrl}
          />
        )}

        {activeScreen === 'line-form' && (
          <LineRegisterView key="line-form" previewStep="form" />
        )}
        {activeScreen === 'line-otp' && (
          <LineRegisterView key="line-otp" previewStep="otp" />
        )}
        {activeScreen === 'line-success' && (
          <LineRegisterView key="line-success" previewStep="success" />
        )}

        {activeScreen === 'phone-phone' && (
          <PhoneRegisterView key="phone-phone" previewStep="phone" />
        )}
        {activeScreen === 'phone-otp' && (
          <PhoneRegisterView key="phone-otp" previewStep="otp" />
        )}
        {activeScreen === 'phone-profile' && (
          <PhoneRegisterView key="phone-profile" previewStep="profile" />
        )}
        {activeScreen === 'phone-completed' && (
          <PhoneRegisterView key="phone-completed" previewStep="completed" />
        )}
      </div>

      {/* Floating Mobile Preview Switcher Dock */}
      {isDockCollapsed ? (
        <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-[60] flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsDockCollapsed(false)}
            className="rounded-full bg-[#0C2918]/90 px-3.5 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md active:scale-95 transition"
          >
            เปลี่ยนหน้า UI
          </button>
          <button
            type="button"
            onClick={handleClose}
            aria-label="ออกจากพรีวิว"
            className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white text-[#0C2918] shadow-lg border border-gray-200 active:scale-95 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="fixed bottom-0 inset-x-0 z-[60] bg-[#0C2918]/94 backdrop-blur-md border-t border-white/15 px-3 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-white shadow-[0_-8px_28px_rgba(6,26,14,0.3)]">
          <div className="max-w-md mx-auto space-y-2">
            <div className="flex items-center justify-between gap-2 px-0.5">
              <span className="text-[11px] font-bold text-emerald-200">
                UI Preview · หน้าสมัครสมาชิกเริ่มต้น
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsDockCollapsed(true)}
                  className="rounded-lg bg-white/12 px-2.5 py-1 text-[11px] font-semibold text-white/90 hover:bg-white/20 active:scale-95 transition"
                >
                  ซ่อนแถบ
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg bg-[#E61E2A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#C81622] active:scale-95 transition"
                >
                  ออก
                </button>
              </div>
            </div>

            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {PREVIEW_SCREENS.map((screen) => {
                const isActive = activeScreen === screen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveScreen(screen.id)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-[11px] font-bold transition active:scale-95 ${
                      isActive
                        ? 'bg-[#04A148] text-white shadow-xs'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
