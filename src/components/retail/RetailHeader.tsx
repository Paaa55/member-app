'use client';

import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconClose,
  IconCrown,
  IconPhone,
  IconPin,
  IconSearch,
  IconTag,
  IconChevronRight,
} from '@/components/ui/Icons';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

interface NavItem {
  label: string;
  href: string;
  matchExact?: boolean;
  isHot?: boolean;
}

const SHOPPING_NAV_ITEMS: NavItem[] = [
  { label: 'หน้าแรก', href: RETAIL_ROUTES.HOME, matchExact: true },
  { label: 'หมวดหมู่สินค้า', href: RETAIL_ROUTES.CATEGORIES },
  { label: 'โปรโมชั่นแรง', href: RETAIL_ROUTES.PROMOTIONS, isHot: true },
  { label: 'สินค้าแนะนำ', href: RETAIL_ROUTES.FEATURED_PRODUCTS },
  { label: 'สินค้าขายดี', href: RETAIL_ROUTES.BEST_SELLERS },
  { label: 'ข่าวสาร', href: RETAIL_ROUTES.NEWS },
  { label: 'สาขาใกล้ฉัน', href: RETAIL_ROUTES.BRANCHES },
];

export default function RetailHeader() {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchNoticeVisible, setSearchNoticeVisible] = useState(false);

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

    const handleClose = () => setIsDrawerOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearchNoticeVisible(true);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#DCE5DF] shadow-[0_2px_10px_rgba(12,41,24,0.05)]">
      {/* Compact Corporate & Store Utility Strip (Desktop / Tablet) */}
      <div className="hidden md:block bg-[#063B1F] text-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-bold text-white truncate">
              {TUENJAI_COMPANY_INFO.brandNameTh} · {TUENJAI_COMPANY_INFO.tagline}
            </span>
            <span className="hidden lg:inline-block rounded bg-white/12 px-2 py-0.5 text-[10px] font-semibold text-[#FFF08A]">
              Retail Storefront Preview (DEMO Catalog)
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href={RETAIL_ROUTES.BRANCHES}
              className="inline-flex items-center gap-1 text-emerald-100 hover:text-white transition"
            >
              <IconPin className="w-3.5 h-3.5 text-[#86EFAC]" />
              <span>{TUENJAI_COMPANY_INFO.branchCount} สาขา ทั่วภาคใต้</span>
            </Link>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <a
              href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#FFF08A] transition"
            >
              <IconPhone className="w-3.5 h-3.5 text-[#FFF08A]" />
              <span>Call Center {TUENJAI_COMPANY_INFO.callCenterPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Storefront Row: Brand + Prepared Search Bar + TJ Member CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
        {/* Brand Logo */}
        <Link
          href={RETAIL_ROUTES.HOME}
          className="flex items-center gap-2.5 shrink-0 group rounded-lg focus-visible:outline-2 focus-visible:outline-[#027A36]"
        >
          <TuenjaiLogo
            variant="header"
            priority
            className="shrink-0 group-hover:brightness-105 transition"
          />
          <div className="hidden sm:block leading-tight">
            <span className="block text-[15px] font-extrabold text-[#0C2918] tracking-tight">
              {TUENJAI_COMPANY_INFO.brandNameTh}
            </span>
            <span className="block text-[10px] font-bold text-[#027A36]">
              {TUENJAI_COMPANY_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Prepared Product Search Bar UI (Desktop/Tablet — Ready for Future Catalog API, No Fake Engine) */}
        <div className="hidden md:block flex-1 max-w-xl relative">
          <form onSubmit={handleSearchSubmit} role="search" aria-label="ค้นหาสินค้า (เตรียมพร้อมสำหรับแคตตาล็อก)">
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3.5 text-[#4A6254]">
                <IconSearch className="w-4 h-4" />
              </span>
              <input
                type="search"
                readOnly
                onFocus={() => setSearchNoticeVisible(true)}
                onBlur={() => setSearchNoticeVisible(false)}
                aria-label="ช่องค้นหาสินค้า (เปิดใช้งานเร็ว ๆ นี้)"
                placeholder="ค้นหาสินค้า โปรโมชั่น หรือหมวดหมู่... (เร็ว ๆ นี้)"
                className="w-full h-10 rounded-lg border border-[#CEDBD3] bg-[#F6F9F7] pl-10 pr-24 text-sm text-[#0C2918] placeholder:text-[#667D70] focus:border-[#04A148] focus:bg-white transition cursor-pointer"
              />
              <button
                type="submit"
                className="absolute right-1.5 rounded-md bg-[#027A36] hover:bg-[#025625] px-3 py-1.5 text-xs font-bold text-white transition"
              >
                ค้นหา
              </button>
            </div>
          </form>

          {searchNoticeVisible && (
            <div
              role="status"
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-lg border border-[#04A148]/25 bg-white px-3.5 py-2.5 text-xs text-[#1E3B2B] shadow-lg"
            >
              <span className="font-extrabold text-[#027A36]">เตรียมพร้อมสำหรับแคตตาล็อกสินค้าจริง:</span>{' '}
              ระบบค้นหาสินค้าจะเปิดใช้งานในเฟสเชื่อมต่อ Product Catalog API — ตอนนี้สามารถเลือกดู{' '}
              <Link
                href={RETAIL_ROUTES.PROMOTIONS}
                className="font-bold text-[#027A36] underline"
                onMouseDown={(e) => e.preventDefault()}
              >
                โปรโมชั่นทั้งหมด
              </Link>{' '}
              หรือ{' '}
              <Link
                href={RETAIL_ROUTES.BRANCHES}
                className="font-bold text-[#027A36] underline"
                onMouseDown={(e) => e.preventDefault()}
              >
                ค้นหาสาขาใกล้ฉัน
              </Link>
            </div>
          )}
        </div>

        {/* Right Storefront Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="hidden sm:inline-flex md:hidden items-center gap-1 rounded-lg border border-[#E61E2A]/25 bg-[#FFF1F2] px-3 py-2 text-xs font-extrabold text-[#C81622]"
          >
            <IconTag className="w-3.5 h-3.5" />
            <span>โปรโมชั่น</span>
          </Link>

          <Link
            href={RETAIL_ROUTES.BRANCHES}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-[#D4E2DA] bg-white hover:bg-[#F3F9F5] px-3.5 py-2 text-xs font-bold text-[#0C2918] transition"
          >
            <IconPin className="w-4 h-4 text-[#027A36]" />
            <span>สาขาใกล้ฉัน</span>
          </Link>

          {/* Standard anchor ensures clean isolated LIFF initialization in /miniapp */}
          <a
            href={MINIAPP_ROUTES.ENTRY}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition whitespace-nowrap"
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
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D2E0D7] bg-white text-[#0C2918] hover:bg-[#F3F9F5] active:scale-95 transition"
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

      {/* Desktop Secondary Shopping Navigation Bar */}
      <div className="hidden lg:block bg-[#F7FAF8] border-t border-[#E6EFE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
          <nav aria-label="เมนูช้อปปิ้งหลัก" className="flex items-center">
            <ul className="flex items-center gap-1">
              {SHOPPING_NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                const isCategoryEntry = item.href === RETAIL_ROUTES.CATEGORIES;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] rounded-md transition ${
                        active
                          ? 'font-extrabold text-[#027A36] bg-[#E8F6EE] after:content-[""] after:absolute after:left-3 after:right-3 after:bottom-0 after:h-0.5 after:bg-[#04A148]'
                          : isCategoryEntry
                            ? 'font-extrabold text-[#0C2918] hover:text-[#027A36] hover:bg-white'
                            : 'font-semibold text-[#233C2E] hover:text-[#027A36] hover:bg-white'
                      }`}
                    >
                      {isCategoryEntry && (
                        <svg
                          className="w-4 h-4 text-[#027A36]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                          />
                        </svg>
                      )}
                      {item.isHot && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#E61E2A]"
                        />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <span className="text-xs font-semibold text-[#4A6254]">
            ช้อปสะดวกที่หน้าร้าน · สะสมแต้มผ่าน TJ Member
          </span>
        </div>
      </div>

      {/* Mobile Compact Quick Bar (Promotions & Branch Shortcut + Search Entry) */}
      <div className="md:hidden border-t border-[#E8EFEA] bg-[#F8FBF9] px-4 py-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchNoticeVisible((prev) => !prev)}
            className="flex-1 flex items-center gap-2 h-9 rounded-lg border border-[#D4E2DA] bg-white px-3 text-left text-xs text-[#667D70]"
            aria-expanded={searchNoticeVisible}
          >
            <IconSearch className="w-3.5 h-3.5 text-[#027A36] shrink-0" />
            <span className="truncate">ค้นหาสินค้า... (เร็ว ๆ นี้)</span>
          </button>
          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#FFF1F2] border border-[#E61E2A]/25 px-3 text-xs font-extrabold text-[#C81622]"
          >
            <IconTag className="w-3.5 h-3.5" />
            <span>โปรแรง</span>
          </Link>
        </div>

        {searchNoticeVisible && (
          <p
            role="status"
            className="mt-2 rounded-lg bg-white border border-[#04A148]/20 px-3 py-2 text-[11px] text-[#1E3B2B]"
          >
            ระบบค้นหาสินค้าจะเปิดใช้งานพร้อม Product Catalog API เร็ว ๆ นี้
          </p>
        )}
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
            {SHOPPING_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeDrawer}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                      active
                        ? 'bg-[#E9F7EF] font-extrabold text-[#027A36] border-l-4 border-[#04A148]'
                        : 'font-semibold text-[#183524] hover:bg-[#F5FAF7]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {item.isHot && (
                        <span className="h-2 w-2 rounded-full bg-[#E61E2A]" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <IconChevronRight className="w-4 h-4 opacity-60" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 rounded-xl bg-[#08381E] text-white p-4 space-y-3">
            <div>
              <p className="text-xs font-extrabold text-[#FFF08A]">
                TJ Member · สิทธิพิเศษสมาชิก
              </p>
              <p className="text-[11px] text-emerald-100/90 mt-1 leading-relaxed">
                สะสมคะแนน 25 บาท = 1 แต้ม รับคูปองส่วนลดและสแกนบาร์โค้ดหน้าร้านทุกสาขา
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
