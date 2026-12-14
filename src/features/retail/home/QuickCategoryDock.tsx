import Link from 'next/link';
import { RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import {
  IconChevronRight,
  IconGift,
  IconHome,
  IconPin,
  IconShoppingBag,
  IconSparkle,
  IconStore,
  IconTag,
  IconTarget,
} from '@/components/ui/Icons';

interface QuickCategoryItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  cardHoverClass: string;
  orbGradientClass: string;
  orbShadowClass: string;
  badgeClass: string;
  glowClass: string;
  icon: 'kitchen' | 'home' | 'storage' | 'stationery' | 'personal' | 'tools' | 'promo' | 'branch';
}

const QUICK_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'cat-kitchen',
    label: 'เครื่องครัว',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=kitchen`,
    cardHoverClass: 'hover:border-[#04A148]/55 hover:shadow-[0_14px_30px_-8px_rgba(4,161,72,0.28)]',
    orbGradientClass: 'from-[#10B981] to-[#027A36]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(4,161,72,0.45)]',
    badgeClass: 'bg-[#E8F8EF] text-[#027A36]',
    glowClass: 'bg-[#10B981]/20',
    icon: 'kitchen',
  },
  {
    id: 'cat-home',
    label: 'ของใช้ในบ้าน',
    sublabel: 'เริ่ม ฿25',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=home`,
    cardHoverClass: 'hover:border-[#0284C7]/55 hover:shadow-[0_14px_30px_-8px_rgba(2,132,199,0.26)]',
    orbGradientClass: 'from-[#38BDF8] to-[#0369A1]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(2,132,199,0.42)]',
    badgeClass: 'bg-[#E0F2FE] text-[#0369A1]',
    glowClass: 'bg-[#38BDF8]/20',
    icon: 'home',
  },
  {
    id: 'cat-storage',
    label: 'จัดเก็บ',
    sublabel: 'เริ่ม ฿29',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=storage`,
    cardHoverClass: 'hover:border-[#7C3AED]/55 hover:shadow-[0_14px_30px_-8px_rgba(124,58,237,0.26)]',
    orbGradientClass: 'from-[#A78BFA] to-[#6D28D9]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(124,58,237,0.42)]',
    badgeClass: 'bg-[#EDE9FE] text-[#6D28D9]',
    glowClass: 'bg-[#A78BFA]/20',
    icon: 'storage',
  },
  {
    id: 'cat-stationery',
    label: 'เครื่องเขียน',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=stationery`,
    cardHoverClass: 'hover:border-[#D97706]/55 hover:shadow-[0_14px_30px_-8px_rgba(217,119,6,0.26)]',
    orbGradientClass: 'from-[#FBBF24] to-[#D97706]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(217,119,6,0.42)]',
    badgeClass: 'bg-[#FEF3C7] text-[#B45309]',
    glowClass: 'bg-[#FBBF24]/22',
    icon: 'stationery',
  },
  {
    id: 'cat-personal',
    label: 'ส่วนตัว',
    sublabel: 'เริ่ม ฿79',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=personal`,
    cardHoverClass: 'hover:border-[#DB2777]/55 hover:shadow-[0_14px_30px_-8px_rgba(219,39,119,0.26)]',
    orbGradientClass: 'from-[#F472B6] to-[#BE185D]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(219,39,119,0.42)]',
    badgeClass: 'bg-[#FCE7F3] text-[#BE185D]',
    glowClass: 'bg-[#F472B6]/20',
    icon: 'personal',
  },
  {
    id: 'cat-tools',
    label: 'ช่างและสวน',
    sublabel: 'เริ่ม ฿55',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=tools`,
    cardHoverClass: 'hover:border-[#0D9488]/55 hover:shadow-[0_14px_30px_-8px_rgba(13,148,136,0.26)]',
    orbGradientClass: 'from-[#2DD4BF] to-[#0F766E]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(13,148,136,0.42)]',
    badgeClass: 'bg-[#CCFBF1] text-[#0F766E]',
    glowClass: 'bg-[#2DD4BF]/20',
    icon: 'tools',
  },
  {
    id: 'cat-promo',
    label: 'โปรโมชั่น',
    sublabel: 'ลดแรงทุกวัน',
    href: RETAIL_ROUTES.PROMOTIONS,
    cardHoverClass: 'hover:border-[#E61E2A]/55 hover:shadow-[0_14px_30px_-8px_rgba(230,30,42,0.28)]',
    orbGradientClass: 'from-[#FB7185] to-[#DC2626]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(230,30,42,0.45)]',
    badgeClass: 'bg-[#FFE4E6] text-[#C81622]',
    glowClass: 'bg-[#FB7185]/22',
    icon: 'promo',
  },
  {
    id: 'cat-branch',
    label: 'สาขาใกล้ฉัน',
    sublabel: `${TUENJAI_COMPANY_INFO.branchCount} สาขา`,
    href: RETAIL_ROUTES.BRANCHES,
    cardHoverClass: 'hover:border-[#04A148]/55 hover:shadow-[0_14px_30px_-8px_rgba(2,122,54,0.28)]',
    orbGradientClass: 'from-[#04A148] to-[#064E26]',
    orbShadowClass: 'shadow-[0_8px_18px_-4px_rgba(6,78,38,0.42)]',
    badgeClass: 'bg-[#DCFCE7] text-[#025625]',
    glowClass: 'bg-[#04A148]/20',
    icon: 'branch',
  },
];

function CategoryTileIcon({ icon, className }: { icon: QuickCategoryItem['icon']; className: string }) {
  switch (icon) {
    case 'kitchen':
      return <IconShoppingBag className={className} />;
    case 'home':
      return <IconHome className={className} />;
    case 'storage':
      return <IconStore className={className} />;
    case 'stationery':
      return <IconSparkle className={className} />;
    case 'personal':
      return <IconGift className={className} />;
    case 'tools':
      return <IconTarget className={className} />;
    case 'promo':
      return <IconTag className={className} />;
    case 'branch':
      return <IconPin className={className} />;
  }
}

export default function QuickCategoryDock() {
  return (
    <section
      aria-label="หมวดหมู่สินค้าและทางลัดช้อปปิ้ง"
      className="relative bg-gradient-to-b from-[#F5FAF7] via-white to-white border-b border-[#E5EFE9]"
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

        {/* Modern Kinetic Category Tiles: Tactile 2-Col Pill Cards on Mobile -> 8-Col Floating Orbs on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3">
          {QUICK_CATEGORIES.map((item, idx) => (
            <Link
              key={item.id}
              href={item.href}
              style={{ animationDelay: `${idx * 45}ms` }}
              className={`tj-tile-enter tj-sheen group relative flex sm:flex-col items-center sm:text-center gap-3 sm:gap-0 rounded-2xl border border-[#E5EFE9] bg-white/95 p-3 sm:px-2 sm:py-3.5 shadow-[0_3px_12px_rgba(12,41,24,0.04)] hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${item.cardHoverClass}`}
            >
              {/* Soft Hover Ambient Glow */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 h-14 w-14 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${item.glowClass}`}
              />

              {/* Gradient Floating Icon Orb */}
              <span
                className={`relative z-10 flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white ring-2 ring-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6 ${item.orbGradientClass} ${item.orbShadowClass}`}
              >
                <CategoryTileIcon icon={item.icon} className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
              </span>

              {/* Label + Color-Matched Micro Price/Tag Pill */}
              <div className="relative z-10 min-w-0 flex-1 sm:flex-none sm:mt-2.5 flex flex-col items-start sm:items-center">
                <span className="text-xs font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-tight truncate max-w-full transition-colors">
                  {item.label}
                </span>
                <span
                  className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold leading-none transition-transform duration-300 group-hover:scale-105 ${item.badgeClass}`}
                >
                  {item.sublabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
