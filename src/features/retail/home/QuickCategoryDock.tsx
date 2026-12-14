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
  c1: string;
  c2: string;
  glow: string;
  badgeClass: string;
}

const STROKE_WIDTH = 1.2;

const QUICK_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'kitchen',
    label: 'เครื่องครัว',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=kitchen`,
    c1: '#10B981',
    c2: '#027A36',
    glow: 'rgba(4,161,72,0.28)',
    badgeClass: 'bg-[#E7F8EE] text-[#027A36]',
  },
  {
    id: 'home',
    label: 'ของใช้ในบ้าน',
    sublabel: 'เริ่ม ฿25',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=home`,
    c1: '#38BDF8',
    c2: '#0369A1',
    glow: 'rgba(2,132,199,0.28)',
    badgeClass: 'bg-[#E0F2FE] text-[#0369A1]',
  },
  {
    id: 'storage',
    label: 'จัดเก็บ',
    sublabel: 'เริ่ม ฿29',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=storage`,
    c1: '#A78BFA',
    c2: '#6D28D9',
    glow: 'rgba(109,40,217,0.28)',
    badgeClass: 'bg-[#EDE9FE] text-[#6D28D9]',
  },
  {
    id: 'stationery',
    label: 'เครื่องเขียน',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=stationery`,
    c1: '#FBBF24',
    c2: '#D97706',
    glow: 'rgba(217,119,6,0.28)',
    badgeClass: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    id: 'personal',
    label: 'ส่วนตัว',
    sublabel: 'เริ่ม ฿79',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=personal`,
    c1: '#F472B6',
    c2: '#BE185D',
    glow: 'rgba(190,24,93,0.28)',
    badgeClass: 'bg-[#FCE7F3] text-[#BE185D]',
  },
  {
    id: 'tools',
    label: 'ช่างและสวน',
    sublabel: 'เริ่ม ฿55',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=tools`,
    c1: '#2DD4BF',
    c2: '#0F766E',
    glow: 'rgba(15,118,110,0.28)',
    badgeClass: 'bg-[#CCFBF1] text-[#0F766E]',
  },
  {
    id: 'promo',
    label: 'โปรโมชั่น',
    sublabel: 'ลดแรงทุกวัน',
    href: RETAIL_ROUTES.PROMOTIONS,
    c1: '#FB7185',
    c2: '#DC2626',
    glow: 'rgba(220,38,38,0.30)',
    badgeClass: 'bg-[#FFE4E6] text-[#C81622]',
  },
  {
    id: 'branch',
    label: 'สาขาใกล้ฉัน',
    sublabel: `${TUENJAI_COMPANY_INFO.branchCount} สาขา`,
    href: RETAIL_ROUTES.BRANCHES,
    c1: '#04A148',
    c2: '#025625',
    glow: 'rgba(2,86,37,0.30)',
    badgeClass: 'bg-[#DCFCE7] text-[#025625]',
  },
];

function CategoryDuotoneIcon({
  id,
  c1,
  c2,
}: {
  id: CategoryIconId;
  c1: string;
  c2: string;
}) {
  const gradId = `tj-cat-7a-${id}`;
  const gradRef = `url(#${gradId})`;

  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>

      {id === 'kitchen' && (
        <>
          <rect x="5.5" y="10" width="13" height="9.5" rx="3.2" fill={gradRef} fillOpacity={0.18} />
          <path
            d="M9 5.5c0-1 .8-1.5.8-2.5M12 5c0-1 .8-1.5.8-2.5M15 5.5c0-1 .8-1.5.8-2.5"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            opacity={0.8}
          />
          <path
            d="M4 10h16M5.5 10v6.5A3.5 3.5 0 009 20h6a3.5 3.5 0 003.5-3.5V10M2.5 12h2M19.5 12h2M9.5 10V8.8A1.8 1.8 0 0111.3 7h1.4a1.8 1.8 0 011.8 1.8V10"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {id === 'home' && (
        <>
          <path
            d="M5.5 10L12 4.5 18.5 10V19a1.5 1.5 0 01-1.5 1.5H7A1.5 1.5 0 015.5 19v-9z"
            fill={gradRef}
            fillOpacity={0.18}
          />
          <path
            d="M3 11l9-7.5L21 11M5.5 9.5V19a1.5 1.5 0 001.5 1.5h10a1.5 1.5 0 001.5-1.5V9.5M10 20.5v-5a2 2 0 114 0v5M18.5 4v3M17 5.5h3"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {id === 'storage' && (
        <>
          <path
            d="M5 12h14l-1.2 6.5a2 2 0 01-2 1.5H8.2a2 2 0 01-2-1.5L5 12z"
            fill={gradRef}
            fillOpacity={0.18}
          />
          <path
            d="M8 9.5l2.5-4.5M16 9.5L13.5 5M5 12.5l1.2 6a2 2 0 002 1.5h7.6a2 2 0 002-1.5l1.2-6M9.5 15.2v2.3M12 15.2v2.3M14.5 15.2v2.3"
            stroke={gradRef}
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
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
          />
        </>
      )}

      {id === 'stationery' && (
        <>
          <rect x="4" y="4" width="12" height="16" rx="2.5" fill={gradRef} fillOpacity={0.18} />
          <path
            d="M14 4H6.5A2.5 2.5 0 004 6.5v11A2.5 2.5 0 006.5 20h7.5M7.5 8.5h4.5M7.5 12h3.5M7.5 15.5h2.5M18.6 5.4a1.9 1.9 0 012.7 2.7l-6.4 6.4-3.3.8.8-3.3 6.2-6.6z"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {id === 'personal' && (
        <>
          <rect x="7" y="10" width="9" height="10.5" rx="3" fill={gradRef} fillOpacity={0.18} />
          <path
            d="M11.5 4.5V7M9 4.5h4.5l1.5 1M9.5 14h4M18.5 8v2.5M17.25 9.25h2.5"
            stroke={gradRef}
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
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
          />
          <rect
            x="7"
            y="9.8"
            width="9"
            height="10.7"
            rx="3"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
          />
        </>
      )}

      {id === 'tools' && (
        <>
          <path
            d="M14 14.5c0-3.8 2.6-6.5 6.5-6.5 0 3.8-2.5 6.5-6.5 6.5z"
            fill={gradRef}
            fillOpacity={0.22}
          />
          <path
            d="M11.5 6.5a3.8 3.8 0 00-5.1 4.6l-2.6 2.6a1.7 1.7 0 002.4 2.4l2.6-2.6a3.8 3.8 0 004.6-5.1l-1.9 1.9-1.9-1.9 1.9-1.9zM14 20v-5.5c0-3.8 2.6-6.5 6.5-6.5 0 3.8-2.5 6.5-6.5 6.5M14 17c-1.4-1.5-2.8-2-4.5-1.8"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {id === 'promo' && (
        <>
          <circle cx="12" cy="12" r="8" fill={gradRef} fillOpacity={0.16} />
          <path
            d="M12 2.8l2.1 1.7 2.7-.2 1.2 2.4 2.4 1.2-.2 2.7 1.7 2.1-1.7 2.1.2 2.7-2.4 1.2-1.2 2.4-2.7-.2-2.1 1.7-2.1-1.7-2.7.2-1.2-2.4-2.4-1.2.2-2.7L2.8 12l1.7-2.1-.2-2.7 2.4-1.2 1.2-2.4 2.7.2L12 2.8zM9.5 14.5l5-5"
            stroke={gradRef}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="9.5" r="0.95" fill={gradRef} />
          <circle cx="14.5" cy="14.5" r="0.95" fill={gradRef} />
        </>
      )}

      {id === 'branch' && (
        <>
          <path
            d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1113 0c0 5.7-6.5 11-6.5 11z"
            fill={gradRef}
            fillOpacity={0.18}
          />
          <path
            d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1113 0c0 5.7-6.5 11-6.5 11zM8.8 10h6.4M9.5 10v3.2h5V10M8.5 10l.8-2.2h5.4l.8 2.2"
            stroke={gradRef}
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
      className="relative bg-white border-b border-[#E7EFEA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-7">
        {/* Clean Dock Header Row */}
        <div className="flex items-center justify-between gap-3 mb-5">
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

        {/* Style 7A (1.2px stroke): Frameless, No-Background Floating Gradient Duotone Icons */}
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-x-2 gap-y-4 sm:gap-x-3">
          {QUICK_CATEGORIES.map((item, idx) => (
            <Link
              key={item.id}
              href={item.href}
              style={{ animationDelay: `${idx * 45}ms` }}
              className="tj-tile-enter group flex flex-col items-center text-center py-1.5 px-1 rounded-2xl active:scale-95 transition-transform duration-300"
            >
              <span
                className="flex h-12 w-12 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-5"
                style={{ filter: `drop-shadow(0 5px 9px ${item.glow})` }}
              >
                <CategoryDuotoneIcon id={item.id} c1={item.c1} c2={item.c2} />
              </span>

              <span className="mt-1.5 text-[11px] sm:text-xs font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-tight transition-colors">
                {item.label}
              </span>

              <span
                className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold leading-none transition-transform duration-300 group-hover:scale-105 ${item.badgeClass}`}
              >
                {item.sublabel}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
