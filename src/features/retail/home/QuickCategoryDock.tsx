import Link from 'next/link';
import { RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import {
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
  bgClass: string;
  iconBgClass: string;
  iconColorClass: string;
  icon: 'kitchen' | 'home' | 'storage' | 'stationery' | 'personal' | 'tools' | 'promo' | 'branch';
}

const QUICK_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'cat-kitchen',
    label: 'เครื่องครัว',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=kitchen`,
    bgClass: 'hover:border-[#04A148]/50 hover:bg-[#F3FBF6]',
    iconBgClass: 'bg-[#E6F7ED]',
    iconColorClass: 'text-[#027A36]',
    icon: 'kitchen',
  },
  {
    id: 'cat-home',
    label: 'ของใช้ในบ้าน',
    sublabel: 'เริ่ม ฿25',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=home`,
    bgClass: 'hover:border-[#0284C7]/45 hover:bg-[#F0F9FF]',
    iconBgClass: 'bg-[#E0F2FE]',
    iconColorClass: 'text-[#0369A1]',
    icon: 'home',
  },
  {
    id: 'cat-storage',
    label: 'จัดเก็บ',
    sublabel: 'เริ่ม ฿29',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=storage`,
    bgClass: 'hover:border-[#7C3AED]/45 hover:bg-[#F5F3FF]',
    iconBgClass: 'bg-[#EDE9FE]',
    iconColorClass: 'text-[#6D28D9]',
    icon: 'storage',
  },
  {
    id: 'cat-stationery',
    label: 'เครื่องเขียน',
    sublabel: 'เริ่ม ฿20',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=stationery`,
    bgClass: 'hover:border-[#D97706]/45 hover:bg-[#FFFBEB]',
    iconBgClass: 'bg-[#FEF3C7]',
    iconColorClass: 'text-[#B45309]',
    icon: 'stationery',
  },
  {
    id: 'cat-personal',
    label: 'ส่วนตัว',
    sublabel: 'เริ่ม ฿79',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=personal`,
    bgClass: 'hover:border-[#DB2777]/45 hover:bg-[#FDF2F8]',
    iconBgClass: 'bg-[#FCE7F3]',
    iconColorClass: 'text-[#BE185D]',
    icon: 'personal',
  },
  {
    id: 'cat-tools',
    label: 'ช่างและสวน',
    sublabel: 'เริ่ม ฿55',
    href: `${RETAIL_ROUTES.PRODUCTS}?category=tools`,
    bgClass: 'hover:border-[#0D9488]/45 hover:bg-[#F0FDFA]',
    iconBgClass: 'bg-[#CCFBF1]',
    iconColorClass: 'text-[#0F766E]',
    icon: 'tools',
  },
  {
    id: 'cat-promo',
    label: 'โปรโมชั่น',
    sublabel: 'ลดแรงทุกวัน',
    href: RETAIL_ROUTES.PROMOTIONS,
    bgClass: 'hover:border-[#E61E2A]/45 hover:bg-[#FFF5F5]',
    iconBgClass: 'bg-[#FFE4E6]',
    iconColorClass: 'text-[#E61E2A]',
    icon: 'promo',
  },
  {
    id: 'cat-branch',
    label: 'สาขาใกล้ฉัน',
    sublabel: `${TUENJAI_COMPANY_INFO.branchCount} สาขา`,
    href: RETAIL_ROUTES.BRANCHES,
    bgClass: 'hover:border-[#04A148]/50 hover:bg-[#F3FBF6]',
    iconBgClass: 'bg-[#DCFCE7]',
    iconColorClass: 'text-[#027A36]',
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
    <section aria-label="หมวดหมู่สินค้าและทางลัดช้อปปิ้ง" className="bg-white border-b border-[#E7EFEA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3">
          {QUICK_CATEGORIES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`group flex flex-col items-center text-center rounded-2xl border border-[#EAF1EC] bg-white px-2 py-3 shadow-[0_2px_8px_rgba(12,41,24,0.03)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(12,41,24,0.08)] transition ${item.bgClass}`}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${item.iconBgClass} ${item.iconColorClass}`}
              >
                <CategoryTileIcon icon={item.icon} className="w-5 h-5" />
              </span>
              <span className="mt-2 text-[11px] sm:text-xs font-extrabold text-[#0C2918] leading-tight line-clamp-1">
                {item.label}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold text-[#60766A]">
                {item.sublabel}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
