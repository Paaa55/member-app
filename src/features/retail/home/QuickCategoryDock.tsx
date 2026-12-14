import type { CSSProperties } from 'react';
import Link from 'next/link';
import { RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { IconChevronRight, IconStore, IconTag } from '@/components/ui/Icons';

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
  tileGradient: string;
  glow: string;
  glowHover: string;
  hoverBg: string;
  hoverBorder: string;
  pillBg: string;
  pillText: string;
}

const QUICK_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'kitchen',
    label: 'เครื่องครัว',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=kitchen`,
    tileGradient: 'bg-gradient-to-br from-[#06B853] to-[#027A36]',
    glow: 'rgba(4, 161, 72, 0.32)',
    glowHover: 'rgba(4, 161, 72, 0.48)',
    hoverBg: '#F2FBF6',
    hoverBorder: 'rgba(4, 161, 72, 0.24)',
    pillBg: '#E7F8EE',
    pillText: '#027A36',
  },
  {
    id: 'home',
    label: 'ของใช้ในบ้าน',
    sublabel: 'เริ่ม ฿25',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=home`,
    tileGradient: 'bg-gradient-to-br from-[#22A7F0] to-[#0284C7]',
    glow: 'rgba(2, 132, 199, 0.30)',
    glowHover: 'rgba(2, 132, 199, 0.46)',
    hoverBg: '#F0F9FF',
    hoverBorder: 'rgba(2, 132, 199, 0.24)',
    pillBg: '#E0F2FE',
    pillText: '#0369A1',
  },
  {
    id: 'storage',
    label: 'จัดเก็บ',
    sublabel: 'เริ่ม ฿29',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=storage`,
    tileGradient: 'bg-gradient-to-br from-[#A855F7] to-[#7E22CE]',
    glow: 'rgba(126, 34, 206, 0.30)',
    glowHover: 'rgba(126, 34, 206, 0.46)',
    hoverBg: '#F7F3FF',
    hoverBorder: 'rgba(126, 34, 206, 0.22)',
    pillBg: '#EDE9FE',
    pillText: '#6D28D9',
  },
  {
    id: 'stationery',
    label: 'เครื่องเขียน',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=stationery`,
    tileGradient: 'bg-gradient-to-br from-[#FFB020] to-[#EA580C]',
    glow: 'rgba(234, 88, 12, 0.30)',
    glowHover: 'rgba(234, 88, 12, 0.46)',
    hoverBg: '#FFF8ED',
    hoverBorder: 'rgba(234, 88, 12, 0.24)',
    pillBg: '#FEF3C7',
    pillText: '#B45309',
  },
  {
    id: 'personal',
    label: 'ส่วนตัว',
    sublabel: 'เริ่ม ฿79',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=personal`,
    tileGradient: 'bg-gradient-to-br from-[#F472B6] to-[#DB2777]',
    glow: 'rgba(219, 39, 119, 0.30)',
    glowHover: 'rgba(219, 39, 119, 0.46)',
    hoverBg: '#FDF2F8',
    hoverBorder: 'rgba(219, 39, 119, 0.24)',
    pillBg: '#FCE7F3',
    pillText: '#BE185D',
  },
  {
    id: 'tools',
    label: 'ช่างและสวน',
    sublabel: 'เริ่ม ฿55',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=tools`,
    tileGradient: 'bg-gradient-to-br from-[#14B8A6] to-[#0F766E]',
    glow: 'rgba(15, 118, 110, 0.30)',
    glowHover: 'rgba(15, 118, 110, 0.46)',
    hoverBg: '#F0FDFA',
    hoverBorder: 'rgba(15, 118, 110, 0.24)',
    pillBg: '#CCFBF1',
    pillText: '#0F766E',
  },
  {
    id: 'promo',
    label: 'โปรโมชั่น',
    sublabel: 'ลดแรงทุกวัน',
    href: RETAIL_ROUTES.PROMOTIONS,
    tileGradient: 'bg-gradient-to-br from-[#FF3B47] to-[#D91620]',
    glow: 'rgba(230, 30, 42, 0.32)',
    glowHover: 'rgba(230, 30, 42, 0.48)',
    hoverBg: '#FFF4F5',
    hoverBorder: 'rgba(217, 22, 32, 0.24)',
    pillBg: '#FFE4E6',
    pillText: '#C81622',
  },
  {
    id: 'branch',
    label: 'สาขาใกล้ฉัน',
    sublabel: `${TUENJAI_COMPANY_INFO.branchCount} สาขา`,
    href: RETAIL_ROUTES.BRANCHES,
    tileGradient: 'bg-gradient-to-br from-[#10B981] to-[#025625]',
    glow: 'rgba(2, 86, 37, 0.32)',
    glowHover: 'rgba(2, 86, 37, 0.48)',
    hoverBg: '#F0FBF4',
    hoverBorder: 'rgba(4, 161, 72, 0.28)',
    pillBg: '#DCFCE7',
    pillText: '#025625',
  },
];

function MiniAppCategoryGlyph({ id }: { id: CategoryIconId }) {
  const iconClass = 'tj-miniapp-glyph w-5 h-5 sm:w-[22px] sm:h-[22px]';

  if (id === 'promo') {
    return <IconTag className={iconClass} />;
  }

  if (id === 'branch') {
    return <IconStore className={iconClass} />;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={iconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === 'kitchen' && (
        <>
          <path d="M9 5.5c0-1 .8-1.5.8-2.5M12 5c0-1 .8-1.5.8-2.5M15 5.5c0-1 .8-1.5.8-2.5" opacity={0.9} />
          <path d="M4 10h16M5.5 10v6.5A3.5 3.5 0 009 20h6a3.5 3.5 0 003.5-3.5V10M2.5 12h2M19.5 12h2M9.5 10V8.8A1.8 1.8 0 0111.3 7h1.4a1.8 1.8 0 011.8 1.8V10" />
        </>
      )}

      {id === 'home' && (
        <path d="M3 11l9-7.5L21 11M5.5 9.5V19a1.5 1.5 0 001.5 1.5h10a1.5 1.5 0 001.5-1.5V9.5M10 20.5v-5a2 2 0 114 0v5" />
      )}

      {id === 'storage' && (
        <>
          <path d="M8 9.5l2.5-4.5M16 9.5L13.5 5M5 12.5l1.2 6a2 2 0 002 1.5h7.6a2 2 0 002-1.5l1.2-6M9.5 15.2v2.3M12 15.2v2.3M14.5 15.2v2.3" />
          <rect x="3" y="9.5" width="18" height="3" rx="1.2" />
        </>
      )}

      {id === 'stationery' && (
        <path d="M14 4H6.5A2.5 2.5 0 004 6.5v11A2.5 2.5 0 006.5 20h7.5M7.5 8.5h4.5M7.5 12h3.5M7.5 15.5h2.5M18.6 5.4a1.9 1.9 0 012.7 2.7l-6.4 6.4-3.3.8.8-3.3 6.2-6.6z" />
      )}

      {id === 'personal' && (
        <>
          <path d="M11.5 4.5V7M9 4.5h4.5l1.5 1M9.5 14h4M18.5 8v2.5M17.25 9.25h2.5" />
          <rect x="9.5" y="7" width="4" height="2.8" rx="0.8" />
          <rect x="7" y="9.8" width="9" height="10.7" rx="3" />
        </>
      )}

      {id === 'tools' && (
        <path d="M11.5 6.5a3.8 3.8 0 00-5.1 4.6l-2.6 2.6a1.7 1.7 0 002.4 2.4l2.6-2.6a3.8 3.8 0 004.6-5.1l-1.9 1.9-1.9-1.9 1.9-1.9zM14 20v-5.5c0-3.8 2.6-6.5 6.5-6.5 0 3.8-2.5 6.5-6.5 6.5M14 17c-1.4-1.5-2.8-2-4.5-1.8" />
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        {/* Sleek Dock Header Row */}
        <div className="flex items-center justify-between gap-3 mb-3.5">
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

        {/* /miniapp-style White Surface Dock Card with Vivid Gradient Squircle Buttons + Hover Animations */}
        <div className="rounded-[20px] bg-white px-2.5 py-3 sm:px-3.5 sm:py-4 tj-surface-shadow border border-[#04A148]/12">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5 sm:gap-2">
            {QUICK_CATEGORIES.map((item, idx) => {
              const tileVars = {
                animationDelay: `${idx * 40}ms`,
                '--cat-glow': item.glow,
                '--cat-glow-hover': item.glowHover,
                '--cat-hover-bg': item.hoverBg,
                '--cat-hover-border': item.hoverBorder,
              } as CSSProperties;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  style={tileVars}
                  className="tj-tile-enter tj-cat-tile group flex sm:flex-col items-center sm:text-center gap-3 sm:gap-0 rounded-2xl border border-transparent bg-transparent px-2.5 py-2 sm:px-1.5 sm:py-2.5 active:scale-95"
                >
                  {/* Signature /miniapp Rounded Squircle Gradient Button */}
                  <span
                    className={`tj-miniapp-squircle flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl text-white ${item.tileGradient}`}
                  >
                    <MiniAppCategoryGlyph id={item.id} />
                  </span>

                  {/* Label + Subtle Micro Price/Tag Pill */}
                  <div className="min-w-0 flex-1 sm:flex-none sm:mt-2.5 flex flex-col items-start sm:items-center">
                    <span className="text-xs font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-tight tracking-tight truncate max-w-full transition-colors">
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
      </div>
    </section>
  );
}
