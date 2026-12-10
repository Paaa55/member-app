/* eslint-disable @next/next/no-img-element */
'use client';

import { IconBell, IconCoins, IconHome, IconTicket } from '@/components/ui/Icons';

export type MainTabId = 'home' | 'coupons' | 'points' | 'notifications' | 'profile';

interface BottomNavProps {
  activeTab: MainTabId | null;
  onChangeTab: (tab: MainTabId) => void;
  profilePictureUrl?: string;
  memberName: string;
  couponCount?: number;
  unreadNotifications?: number;
}

export default function BottomNav({
  activeTab,
  onChangeTab,
  profilePictureUrl,
  memberName,
  couponCount = 0,
  unreadNotifications = 0,
}: BottomNavProps) {
  const navItems: {
    id: MainTabId;
    label: string;
  }[] = [
    { id: 'home', label: 'หน้าหลัก' },
    { id: 'coupons', label: 'คูปอง' },
    { id: 'points', label: 'คะแนนสะสม' },
    { id: 'notifications', label: 'แจ้งเตือน' },
    { id: 'profile', label: 'โปรไฟล์' },
  ];

  return (
    <nav
      aria-label="เมนูหลัก"
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#04A148]/12 shadow-[0_-6px_24px_rgba(12,41,24,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 px-1.5 py-1.5">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition active:scale-95 ${
                isActive ? 'text-[#027A36]' : 'text-gray-500 hover:text-[#0C2918]'
              }`}
            >
              {/* Active top indicator pill */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 h-0.5 w-7 rounded-full bg-[#04A148]"
                />
              )}

              <div className="relative flex h-6 w-6 items-center justify-center">
                {item.id === 'home' && <IconHome className="w-[22px] h-[22px]" />}
                {item.id === 'coupons' && (
                  <>
                    <IconTicket className="w-[22px] h-[22px]" />
                    {couponCount > 0 && (
                      <span className="absolute -top-1 -right-2 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-[#E61E2A] text-[9px] font-extrabold text-white ring-2 ring-white">
                        {couponCount}
                      </span>
                    )}
                  </>
                )}
                {item.id === 'points' && <IconCoins className="w-[22px] h-[22px]" />}
                {item.id === 'notifications' && (
                  <>
                    <IconBell className="w-[22px] h-[22px]" />
                    {unreadNotifications > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#E61E2A] ring-2 ring-white" />
                    )}
                  </>
                )}
                {item.id === 'profile' &&
                  (profilePictureUrl ? (
                    <img
                      src={profilePictureUrl}
                      alt={memberName}
                      className={`h-6 w-6 rounded-full object-cover transition ${
                        isActive
                          ? 'ring-2 ring-[#04A148] ring-offset-1'
                          : 'ring-1 ring-gray-300'
                      }`}
                    />
                  ) : (
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold text-white transition ${
                        isActive
                          ? 'bg-[#04A148] ring-2 ring-[#04A148]/35 ring-offset-1'
                          : 'bg-[#027A36]/80'
                      }`}
                    >
                      {memberName.charAt(0) || 'ต'}
                    </span>
                  ))}
              </div>

              <span
                className={`text-[10px] leading-tight tracking-tight ${
                  isActive ? 'font-extrabold text-[#027A36]' : 'font-semibold text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
