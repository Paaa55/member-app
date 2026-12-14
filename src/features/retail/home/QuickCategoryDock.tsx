import type { CSSProperties } from 'react';
import Link from 'next/link';
import { RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { IconChevronRight } from '@/components/ui/Icons';

type CategoryIconId =
  | 'kitchen'
  | 'home'
  | 'storage'
  | 'stationery'
  | 'personal'
  | 'tools'
  | 'promo'
  | 'branch';

interface QuickCategoryItem {
  id: CategoryIconId;
  label: string;
  sublabel: string;
  href: string;
  gradStart: string;
  gradEnd: string;
  pillBg: string;
  pillText: string;
  iconGlow: string;
  hoverBg: string;
  hoverBorder: string;
  hoverShadow: string;
}

const STROKE_WIDTH = 1.2;

const QUICK_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'kitchen',
    label: 'เครื่องครัว',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=kitchen`,
    gradStart: '#10B981',
    gradEnd: '#027A36',
    pillBg: '#E7F8EE',
    pillText: '#027A36',
    iconGlow: 'rgba(4, 161, 72, 0.26)',
    hoverBg: '#F2FBF6',
    hoverBorder: 'rgba(4, 161, 72, 0.34)',
    hoverShadow: 'rgba(4, 161, 72, 0.26)',
  },
  {
    id: 'home',
    label: 'ของใช้ในบ้าน',
    sublabel: 'เริ่ม ฿25',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=home`,
    gradStart: '#38BDF8',
    gradEnd: '#0369A1',
    pillBg: '#E0F2FE',
    pillText: '#0369A1',
    iconGlow: 'rgba(2, 132, 199, 0.26)',
    hoverBg: '#F0F9FF',
    hoverBorder: 'rgba(2, 132, 199, 0.32)',
    hoverShadow: 'rgba(2, 132, 199, 0.24)',
  },
  {
    id: 'storage',
    label: 'จัดเก็บ',
    sublabel: 'เริ่ม ฿29',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=storage`,
    gradStart: '#A78BFA',
    gradEnd: '#6D28D9',
    pillBg: '#EDE9FE',
    pillText: '#6D28D9',
    iconGlow: 'rgba(109, 40, 217, 0.26)',
    hoverBg: '#F6F3FF',
    hoverBorder: 'rgba(109, 40, 217, 0.3)',
    hoverShadow: 'rgba(109, 40, 217, 0.24)',
  },
  {
    id: 'stationery',
    label: 'เครื่องเขียน',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=stationery`,
    gradStart: '#FBBF24',
    gradEnd: '#D97706',
    pillBg: '#FEF3C7',
    pillText: '#B45309',
    iconGlow: 'rgba(217, 119, 6, 0.26)',
    hoverBg: '#FFFBEB',
    hoverBorder: 'rgba(217, 119, 6, 0.34)',
    hoverShadow: 'rgba(217, 119, 6, 0.24)',
  },
  {
    id: 'personal',
    label: 'ส่วนตัว',
    sublabel: 'เริ่ม ฿79',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=personal`,
    gradStart: '#F472B6',
    gradEnd: '#BE185D',
    pillBg: '#FCE7F3',
    pillText: '#BE185D',
    iconGlow: 'rgba(190, 24, 93, 0.26)',
    hoverBg: '#FDF2F8',
    hoverBorder: 'rgba(190, 24, 93, 0.3)',
    hoverShadow: 'rgba(190, 24, 93, 0.24)',
  },
  {
    id: 'tools',
    label: 'ช่างและสวน',
    sublabel: 'เริ่ม ฿55',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=tools`,
    gradStart: '#2DD4BF',
    gradEnd: '#0F766E',
    pillBg: '#CCFBF1',
    pillText: '#0F766E',
    iconGlow: 'rgba(15, 118, 110, 0.26)',
    hoverBg: '#F0FDFA',
    hoverBorder: 'rgba(15, 118, 110, 0.32)',
    hoverShadow: 'rgba(15, 118, 110, 0.24)',
  },
  {
    id: 'promo',
    label: 'โปรโมชั่น',
    sublabel: 'ลดแรงทุกวัน',
    href: RETAIL_ROUTES.PROMOTIONS,
    gradStart: '#FB7185',
    gradEnd: '#DC2626',
    pillBg: '#FFE4E6',
    pillText: '#C81622',
    iconGlow: 'rgba(220, 38, 38, 0.28)',
    hoverBg: '#FFF5F6',
    hoverBorder: 'rgba(220, 38, 38, 0.32)',
    hoverShadow: 'rgba(220, 38, 38, 0.26)',
  },
  {
    id: 'branch',
    label: 'สาขาใกล้ฉัน',
    sublabel: `${TUENJAI_COMPANY_INFO.branchCount} สาขา`,
    href: RETAIL_ROUTES.BRANCHES,
    gradStart: '#04A148',
    gradEnd: '#025625',
    pillBg: '#DCFCE7',
    pillText: '#025625',
    iconGlow: 'rgba(2, 86, 37, 0.28)',
    hoverBg: '#F0FBF4',
    hoverBorder: 'rgba(4, 161, 72, 0.36)',
    hoverShadow: 'rgba(2, 86, 37, 0.26)',
  },
];

function CategoryGradientIcon({ item }: { item: QuickCategoryItem }) {
  const gradId = `tj-cat-grad-${item.id}`;
  const strokeRef = `url(#${gradId})`;

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-9 h-9 sm:w-10 sm:h-10"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={item.gradStart} />
          <stop offset="100%" stopColor={item.gradEnd} />
        </linearGradient>
      </defs>

      {item.id === 'kitchen' && (
        <>
          <rect
            className="tj-duotone-fill"
            x="5.5"
            y="10"
            width="13"
            height="9.5"
            rx="3.2"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M9 5.5c0-1 .8-1.5.8-2.5M12 5c0-1 .8-1.5.8-2.5M15 5.5c0-1 .8-1.5.8-2.5"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            opacity={0.8}
          />
          <path
            d="M4 10h16M5.5 10v6.5A3.5 3.5 0 009 20h6a3.5 3.5 0 003.5-3.5V10M2.5 12h2M19.5 12h2M9.5 10V8.8A1.8 1.8 0 0111.3 7h1.4a1.8 1.8 0 011.8 1.8V10"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {item.id === 'home' && (
        <>
          <path
            className="tj-duotone-fill"
            d="M5.5 10L12 4.5 18.5 10V19a1.5 1.5 0 01-1.5 1.5H7A1.5 1.5 0 015.5 19v-9z"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M3 11l9-7.5L21 11M5.5 9.5V19a1.5 1.5 0 001.5 1.5h10a1.5 1.5 0 001.5-1.5V9.5M10 20.5v-5a2 2 0 114 0v5M18.5 4v3M17 5.5h3"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {item.id === 'storage' && (
        <>
          <path
            className="tj-duotone-fill"
            d="M5 12h14l-1.2 6.5a2 2 0 01-2 1.5H8.2a2 2 0 01-2-1.5L5 12z"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M8 9.5l2.5-4.5M16 9.5L13.5 5M5 12.5l1.2 6a2 2 0 002 1.5h7.6a2 2 0 002-1.5l1.2-6M9.5 15.2v2.3M12 15.2v2.3M14.5 15.2v2.3"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="3"
            y="9.5"
            width="18"
            height="3"
            rx="1.2"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
          />
        </>
      )}

      {item.id === 'stationery' && (
        <>
          <rect
            className="tj-duotone-fill"
            x="4"
            y="4"
            width="12"
            height="16"
            rx="2.5"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M14 4H6.5A2.5 2.5 0 004 6.5v11A2.5 2.5 0 006.5 20h7.5M7.5 8.5h4.5M7.5 12h3.5M7.5 15.5h2.5M18.6 5.4a1.9 1.9 0 012.7 2.7l-6.4 6.4-3.3.8.8-3.3 6.2-6.6z"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {item.id === 'personal' && (
        <>
          <rect
            className="tj-duotone-fill"
            x="7"
            y="10"
            width="9"
            height="10.5"
            rx="3"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M11.5 4.5V7M9 4.5h4.5l1.5 1M9.5 14h4M18.5 8v2.5M17.25 9.25h2.5"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="9.5"
            y="7"
            width="4"
            height="2.8"
            rx="0.8"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
          />
          <rect
            x="7"
            y="9.8"
            width="9"
            height="10.7"
            rx="3"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
          />
        </>
      )}

      {item.id === 'tools' && (
        <>
          <path
            className="tj-duotone-fill"
            d="M14 14.5c0-3.8 2.6-6.5 6.5-6.5 0 3.8-2.5 6.5-6.5 6.5z"
            fill={strokeRef}
            fillOpacity={0.2}
          />
          <path
            d="M11.5 6.5a3.8 3.8 0 00-5.1 4.6l-2.6 2.6a1.7 1.7 0 002.4 2.4l2.6-2.6a3.8 3.8 0 004.6-5.1l-1.9 1.9-1.9-1.9 1.9-1.9zM14 20v-5.5c0-3.8 2.6-6.5 6.5-6.5 0 3.8-2.5 6.5-6.5 6.5M14 17c-1.4-1.5-2.8-2-4.5-1.8"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {item.id === 'promo' && (
        <>
          <circle
            className="tj-duotone-fill"
            cx="12"
            cy="12"
            r="8"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M12 2.8l2.1 1.7 2.7-.2 1.2 2.4 2.4 1.2-.2 2.7 1.7 2.1-1.7 2.1.2 2.7-2.4 1.2-1.2 2.4-2.7-.2-2.1 1.7-2.1-1.7-2.7.2-1.2-2.4-2.4-1.2.2-2.7L2.8 12l1.7-2.1-.2-2.7 2.4-1.2 1.2-2.4 2.7.2L12 2.8zM9.5 14.5l5-5"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="9.5" r="0.9" fill={strokeRef} />
          <circle cx="14.5" cy="14.5" r="0.9" fill={strokeRef} />
        </>
      )}

      {item.id === 'branch' && (
        <>
          <path
            className="tj-duotone-fill"
            d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1113 0c0 5.7-6.5 11-6.5 11z"
            fill={strokeRef}
            fillOpacity={0.16}
          />
          <path
            d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1113 0c0 5.7-6.5 11-6.5 11zM8.8 10h6.4M9.5 10v3.2h5V10M8.5 10l.8-2.2h5.4l.8 2.2"
            stroke={strokeRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

export default function QuickCategoryDock() {
  return (
    <section
      aria-label="หมวดหมู่สินค้าและทางลัดช้อปปิ้ง"
      className="relative bg-white border-b border-[#E5EFE9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-7">
        {/* Sleek Dock Header Row */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#04A148] animate-pulse" aria-hidden="true" />
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0C2918] tracking-tight">
              เลือกช้อปตามหมวดหมู่
            </h2>
          </div>
          <Link
            href={RETAIL_ROUTES.PRODUCTS}
            className="group inline-flex items-center gap-1 rounded-full bg-[#EFF8F2] hover:bg-[#027A36] px-3 py-1 text-[11px] font-bold text-[#027A36] hover:text-white transition"
          >
            <span>ดูทั้งหมด</span>
            <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* 7A (1.2px) Frameless Floating Gradient Duotone Icons + H2 Tilt/Bloom + Soft Hover Card Frame */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-2.5">
          {QUICK_CATEGORIES.map((item, idx) => {
            const tileVars = {
              animationDelay: `${idx * 40}ms`,
              '--cat-hover-bg': item.hoverBg,
              '--cat-hover-border': item.hoverBorder,
              '--cat-hover-shadow': item.hoverShadow,
            } as CSSProperties;

            return (
              <Link
                key={item.id}
                href={item.href}
                style={tileVars}
                className="tj-tile-enter tj-cat-tile group relative flex sm:flex-col items-center sm:text-center gap-3 sm:gap-0 rounded-2xl border border-transparent bg-transparent px-3 py-2.5 sm:px-2 sm:py-3.5 active:scale-[0.98]"
              >
                {/* Background-free Floating 1.2px Gradient Duotone Icon */}
                <span
                  className="tj-cat-icon relative z-10 flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center"
                  style={{ filter: `drop-shadow(0 4px 8px ${item.iconGlow})` }}
                >
                  <CategoryGradientIcon item={item} />
                </span>

                {/* Label + Color-Matched Micro Price/Tag Pill */}
                <div className="relative z-10 min-w-0 flex-1 sm:flex-none sm:mt-2 flex flex-col items-start sm:items-center">
                  <span className="text-xs font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-tight truncate max-w-full transition-colors">
                    {item.label}
                  </span>
                  <span
                    className="mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold leading-none transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: item.pillBg, color: item.pillText }}
                  >
                    {item.sublabel}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
