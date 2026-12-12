'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconBell,
  IconChevronRight,
  IconClose,
  IconCrown,
  IconGift,
  IconHome,
  IconPhone,
  IconPin,
  IconSearch,
  IconSparkle,
  IconTag,
} from '@/components/ui/Icons';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

interface HeaderMenuItem {
  label: string;
  href: string;
  icon: 'promo' | 'new' | 'member' | 'activity' | 'news' | 'branches';
  isMiniApp?: boolean;
}

const HEADER_NAV_ITEMS: HeaderMenuItem[] = [
  { label: 'โปรโมชั่น', href: RETAIL_ROUTES.PROMOTIONS, icon: 'promo' },
  { label: 'สินค้าแนะนำ', href: '/#new-arrivals', icon: 'new' },
  { label: 'TJ Member', href: MINIAPP_ROUTES.ENTRY, icon: 'member', isMiniApp: true },
  { label: 'กิจกรรม', href: '/#activities', icon: 'activity' },
  { label: 'ข่าวสาร', href: RETAIL_ROUTES.NEWS, icon: 'news' },
  { label: 'สาขาใกล้ฉัน', href: RETAIL_ROUTES.BRANCHES, icon: 'branches' },
];

function MenuIcon({ icon, className = 'w-4 h-4' }: { icon: HeaderMenuItem['icon']; className?: string }) {
  switch (icon) {
    case 'promo':
      return <IconTag className={className} />;
    case 'new':
      return <IconSparkle className={className} />;
    case 'member':
      return <IconCrown className={className} />;
    case 'activity':
      return <IconGift className={className} />;
    case 'news':
      return <IconBell className={className} />;
    case 'branches':
      return <IconPin className={className} />;
  }
}

export default function RetailHeader() {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (item: HeaderMenuItem) => {
    if (item.isMiniApp || item.href.includes('#')) return false;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const openDrawer = useCallback(() => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = drawerRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsDrawerOpen(false);
    openBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const handleClose = () => setIsDrawerOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E5ECE8] shadow-[0_1px_10px_rgba(12,41,24,0.05)]">
      {/* Signature Tuenjai Slim Top Accent Ribbon */}
      <div className="h-1 w-full flex" aria-hidden="true">
        <span className="flex-1 bg-[#04A148]" />
        <span className="w-24 bg-[#FFF08A]" />
        <span className="w-16 bg-[#E61E2A]" />
      </div>

      {/* Main Clean Single-Row Retail Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 lg:h-[68px] flex items-center justify-between gap-4">
        {/* Left: Official Tuenjai Logo + Icon-Above-Label Primary Nav (Desktop) */}
        <div className="flex items-center gap-6 lg:gap-7 min-w-0">
          <Link
            href={RETAIL_ROUTES.HOME}
            className="flex items-center gap-2.5 shrink-0 group rounded-lg focus-visible:outline-2 focus-visible:outline-[#027A36]"
          >
            <TuenjaiLogo
              variant="header"
              priority
              className="shrink-0 group-hover:brightness-105 transition"
            />
            <span className="hidden sm:block text-sm font-extrabold text-[#0C2918] tracking-tight">
              {TUENJAI_COMPANY_INFO.brandNameTh}
            </span>
          </Link>

          {/* Desktop Icon-Above-Label Retail Navigation */}
          <nav aria-label="เมนูหลักร้านค้า" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {HEADER_NAV_ITEMS.map((item) => {
                const active = isActive(item);
                const classes = `relative flex flex-col items-center justify-center gap-0.5 px-3.5 py-1.5 rounded-lg text-[11px] transition ${
                  active
                    ? 'font-extrabold text-[#027A36] bg-[#EFF8F2] after:content-[""] after:absolute after:left-3 after:right-3 after:bottom-0 after:h-0.5 after:bg-[#04A148]'
                    : 'font-semibold text-[#3C5045] hover:text-[#027A36] hover:bg-[#F5FAF7]'
                }`;

                return (
                  <li key={item.href}>
                    {item.isMiniApp ? (
                      <a href={item.href} className={classes}>
                        <MenuIcon icon={item.icon} className="w-4 h-4 text-[#027A36]" />
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={classes}
                      >
                        <MenuIcon
                          icon={item.icon}
                          className={`w-4 h-4 ${
                            item.icon === 'promo'
                              ? 'text-[#E61E2A]'
                              : active
                                ? 'text-[#027A36]'
                                : 'text-[#556B5E]'
                          }`}
                        />
                        <span>{item.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Right: Prepared Search Trigger + TJ Member CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Prepared Search UI Trigger (Future Product Catalog — No Fake Engine) */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-expanded={searchOpen}
            aria-label="ค้นหาสินค้า (เตรียมพร้อมเร็ว ๆ นี้)"
            className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-full border border-[#D8E5DD] bg-[#F8FAF9] hover:bg-[#EFF6F2] text-xs font-semibold text-[#3C5045] transition"
          >
            <IconSearch className="w-4 h-4 text-[#027A36]" />
            <span className="hidden md:inline">ค้นหา</span>
          </button>

          {/* Prominent TJ Member Entry (Standard anchor for clean isolated LIFF init) */}
          <a
            href={MINIAPP_ROUTES.ENTRY}
            className="inline-flex items-center gap-1.5 h-9 sm:h-10 rounded-full bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] px-3.5 sm:px-4 text-xs sm:text-[13px] font-bold text-white shadow-xs transition whitespace-nowrap"
          >
            <IconCrown className="w-4 h-4 text-[#FFF08A] shrink-0" />
            <span>TJ Member</span>
          </a>

          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-label="เปิดเมนูนำทาง"
            aria-controls="retail-mobile-drawer"
            aria-expanded={isDrawerOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E3DB] bg-white text-[#0C2918] hover:bg-[#F3F9F5] active:scale-95 transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Expandable Prepared Search Bar Notice (Zero Fake Search Results) */}
      {searchOpen && (
        <div className="border-t border-[#E6EFE9] bg-[#F7FAF8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 flex-1">
              <div className="relative flex-1 max-w-md">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#027A36]">
                  <IconSearch className="w-4 h-4" />
                </span>
                <input
                  type="search"
                  readOnly
                  aria-label="ค้นหาสินค้า (เปิดใช้งานเร็ว ๆ นี้)"
                  placeholder="ค้นหาสินค้า โปรโมชั่น... (เปิดใช้งานพร้อมแคตตาล็อกสินค้าเร็ว ๆ นี้)"
                  className="w-full h-9 rounded-full border border-[#CEDCD3] bg-white pl-9 pr-4 text-xs text-[#0C2918] placeholder:text-[#667D70]"
                />
              </div>
              <span className="hidden md:inline text-xs text-[#4A6254]">
                เลือกชม{' '}
                <Link
                  href={RETAIL_ROUTES.PROMOTIONS}
                  onClick={() => setSearchOpen(false)}
                  className="font-bold text-[#027A36] underline"
                >
                  โปรโมชั่นทั้งหมด
                </Link>{' '}
                หรือ{' '}
                <Link
                  href={RETAIL_ROUTES.BRANCHES}
                  onClick={() => setSearchOpen(false)}
                  className="font-bold text-[#027A36] underline"
                >
                  ค้นหาสาขาใกล้ฉัน
                </Link>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="self-end sm:self-auto text-xs font-bold text-[#4A6254] hover:text-[#0C2918]"
            >
              ปิด
            </button>
          </div>
        </div>
      )}

      {/* Accessible Native Modal <dialog> Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="retail-mobile-drawer"
        aria-label="เมนูนำทางมือถือ"
        onClick={(e) => {
          if (e.target === drawerRef.current) {
            closeDrawer();
          }
        }}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(86dvw,22rem)] max-w-none bg-white p-0 text-[#112418] shadow-2xl backdrop:bg-[#061A0E]/60 backdrop:backdrop-blur-xs open:flex open:flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5EFE9]">
          <div className="flex items-center gap-2.5 min-w-0">
            <TuenjaiLogo variant="icon" className="h-9 w-9 shrink-0 rounded-lg" />
            <div className="min-w-0 leading-tight">
              <p className="text-sm font-extrabold text-[#0C2918] truncate">
                {TUENJAI_COMPANY_INFO.brandNameTh}
              </p>
              <p className="text-[11px] font-semibold text-[#027A36] truncate">
                {TUENJAI_COMPANY_INFO.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="ปิดเมนู"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F7F4] text-[#0C2918] hover:bg-[#E2EFE7] transition"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="เมนูนำทางมือถือ" className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1">
            <li>
              <Link
                href={RETAIL_ROUTES.HOME}
                onClick={closeDrawer}
                aria-current={pathname === '/' ? 'page' : undefined}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                  pathname === '/'
                    ? 'bg-[#E9F7EF] font-extrabold text-[#027A36] border-l-4 border-[#04A148]'
                    : 'font-semibold text-[#183524] hover:bg-[#F5FAF7]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <IconHome className="w-4 h-4 text-[#027A36]" />
                  <span>หน้าแรก</span>
                </span>
                <IconChevronRight className="w-4 h-4 opacity-60" />
              </Link>
            </li>

            {HEADER_NAV_ITEMS.map((item) => {
              const active = isActive(item);
              const rowClass = `flex items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                active
                  ? 'bg-[#E9F7EF] font-extrabold text-[#027A36] border-l-4 border-[#04A148]'
                  : 'font-semibold text-[#183524] hover:bg-[#F5FAF7]'
              }`;

              return (
                <li key={item.href}>
                  {item.isMiniApp ? (
                    <a href={item.href} className={rowClass}>
                      <span className="flex items-center gap-2.5">
                        <MenuIcon icon={item.icon} className="w-4 h-4 text-[#027A36]" />
                        <span>{item.label}</span>
                      </span>
                      <IconChevronRight className="w-4 h-4 opacity-60" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={active ? 'page' : undefined}
                      className={rowClass}
                    >
                      <span className="flex items-center gap-2.5">
                        <MenuIcon
                          icon={item.icon}
                          className={`w-4 h-4 ${
                            item.icon === 'promo' ? 'text-[#E61E2A]' : 'text-[#027A36]'
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      <IconChevronRight className="w-4 h-4 opacity-60" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-5 rounded-xl bg-[#063B1F] text-white p-4 space-y-3">
            <div>
              <p className="text-xs font-extrabold text-[#FFF08A]">
                สมาชิก TJ Member
              </p>
              <p className="text-[11px] text-emerald-100/90 mt-1 leading-relaxed">
                สะสมคะแนน 25 บาท = 1 แต้ม รับคูปองส่วนลดและสแกนบาร์โค้ดหน้าร้านได้ทุกสาขา
              </p>
            </div>
            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFF08A] hover:bg-[#FDE047] py-2.5 px-4 text-sm font-extrabold text-[#062E18] transition"
            >
              <IconCrown className="w-4 h-4" />
              <span>เข้าสู่ TJ Member</span>
            </a>
          </div>
        </nav>

        <div className="border-t border-[#E5EFE9] px-5 py-3.5 bg-[#FAFDFB] text-xs text-gray-600 space-y-1">
          <a
            href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
            className="flex items-center gap-2 font-bold text-[#027A36]"
          >
            <IconPhone className="w-4 h-4 shrink-0" />
            <span>Call Center: {TUENJAI_COMPANY_INFO.callCenterPhone}</span>
          </a>
          <p className="text-[11px] text-gray-500">
            สำนักงานใหญ่: {TUENJAI_COMPANY_INFO.officePhone}
          </p>
        </div>
      </dialog>
    </header>
  );
}
