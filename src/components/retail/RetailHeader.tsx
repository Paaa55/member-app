'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconClose,
  IconCrown,
  IconPhone,
  IconPin,
  IconChevronRight,
} from '@/components/ui/Icons';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

interface NavItem {
  label: string;
  href: string;
  matchExact?: boolean;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'หน้าแรก', href: RETAIL_ROUTES.HOME, matchExact: true },
  { label: 'โปรโมชั่น', href: RETAIL_ROUTES.PROMOTIONS },
  { label: 'ข่าวสาร', href: RETAIL_ROUTES.NEWS },
  { label: 'สาขา', href: RETAIL_ROUTES.BRANCHES },
  { label: 'เกี่ยวกับเรา', href: RETAIL_ROUTES.ABOUT },
];

export default function RetailHeader() {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const isNavItemActive = (item: NavItem) => {
    if (item.href.includes('#')) return false;
    if (item.matchExact) return pathname === item.href;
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

    const handleClose = () => {
      setIsDrawerOpen(false);
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2ECE6] shadow-[0_1px_12px_rgba(12,41,24,0.04)]">
      {/* Top Corporate Info Strip (Desktop / Tablet) */}
      <div className="hidden md:block bg-[#08381E] text-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <p className="font-medium text-emerald-100/95 truncate">
            {TUENJAI_COMPANY_INFO.legalNameTh} · {TUENJAI_COMPANY_INFO.tagline}
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href={RETAIL_ROUTES.BRANCHES}
              className="inline-flex items-center gap-1.5 text-emerald-100 hover:text-white transition"
            >
              <IconPin className="w-3.5 h-3.5 text-[#86EFAC]" />
              <span>
                {TUENJAI_COMPANY_INFO.branchCount} สาขา ทั่วภาคใต้
              </span>
            </Link>
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <a
              href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFF08A] transition"
            >
              <IconPhone className="w-3.5 h-3.5 text-[#FFF08A]" />
              <span>Call Center {TUENJAI_COMPANY_INFO.callCenterPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link
          href={RETAIL_ROUTES.HOME}
          className="flex items-center gap-3 min-w-0 group rounded-xl focus-visible:outline-2 focus-visible:outline-[#027A36]"
        >
          <TuenjaiLogo
            variant="header"
            priority
            className="shrink-0 group-hover:brightness-105 transition"
          />
          <div className="hidden sm:block min-w-0 leading-tight">
            <span className="block text-[15px] font-extrabold text-[#0C2918] tracking-tight truncate">
              {TUENJAI_COMPANY_INFO.brandNameTh}
            </span>
            <span className="block text-[11px] font-semibold text-[#027A36] truncate">
              {TUENJAI_COMPANY_INFO.brandNameEn}
            </span>
          </div>
        </Link>

        {/* Primary Inline Navigation (Desktop) */}
        <nav aria-label="เมนูหลักเว็บไซต์" className="hidden lg:flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex items-center px-4 py-2 rounded-xl text-sm transition ${
                      active
                        ? 'font-extrabold text-[#027A36] bg-[#EDF7F1] after:content-[""] after:absolute after:left-4 after:right-4 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#04A148]'
                        : 'font-semibold text-[#1D3527] hover:text-[#027A36] hover:bg-[#F4FAF6]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions: Prominent TJ Member CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Standard navigation into /miniapp ensures clean isolated LIFF initialization */}
          <a
            href={MINIAPP_ROUTES.ENTRY}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_4px_14px_rgba(2,122,54,0.22)] transition whitespace-nowrap"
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
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8E8DE] bg-white text-[#0C2918] hover:bg-[#F2FAF5] hover:border-[#04A148]/40 active:scale-95 transition"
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
            <TuenjaiLogo variant="icon" className="h-9 w-9 shrink-0 rounded-xl" />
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
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F7F4] text-[#0C2918] hover:bg-[#E2EFE7] transition"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="เมนูนำทางมือถือ" className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeDrawer}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
                      active
                        ? 'bg-[#E9F7EF] font-extrabold text-[#027A36] border-l-4 border-[#04A148]'
                        : 'font-semibold text-[#183524] hover:bg-[#F5FAF7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <IconChevronRight className="w-4 h-4 opacity-60" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-2xl bg-[#F3F9F5] border border-[#04A148]/15 p-4 space-y-3">
            <div>
              <p className="text-xs font-extrabold text-[#0C2918]">
                บัตรสมาชิกดิจิทัล TJ Member
              </p>
              <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                สะสมคะแนน 25 บาท = 1 แต้ม รับคูปองส่วนลดและสแกนใช้งานได้ทุกสาขา
              </p>
            </div>
            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#027A36] hover:bg-[#025625] py-3 px-4 text-sm font-bold text-white transition"
            >
              <IconCrown className="w-4 h-4 text-[#FFF08A]" />
              <span>เข้าสู่ TJ Member</span>
            </a>
          </div>
        </nav>

        <div className="border-t border-[#E5EFE9] px-5 py-4 bg-[#FAFDFB] text-xs text-gray-600 space-y-1.5">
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
