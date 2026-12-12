'use client';

import CategoryIcon from '@/components/retail/CategoryIcon';
import { ProductCategory } from '@/types/retail';

interface QuickCategoryNavProps {
  categories: ProductCategory[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export default function QuickCategoryNav({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: QuickCategoryNavProps) {
  const handleSelect = (categoryId: string | null) => {
    onSelectCategory(categoryId);
    if (categoryId && typeof document !== 'undefined') {
      const target = document.getElementById('featured-products');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      id="categories"
      aria-labelledby="home-categories-heading"
      className="bg-white border-b border-[#E5ECE8] py-6 sm:py-8 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <h2
              id="home-categories-heading"
              className="text-base sm:text-lg font-extrabold text-[#0C2918] tracking-tight"
            >
              เลือกชมตามหมวดหมู่สินค้า
            </h2>
            <span className="rounded bg-[#EEF5F1] border border-[#D4E4DA] px-2 py-0.5 text-[10px] font-bold text-[#3D5B4A]">
              หมวดหมู่ตัวอย่าง · DEMO
            </span>
          </div>

          {selectedCategoryId && (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="text-xs font-bold text-[#027A36] hover:text-[#025625] underline"
            >
              แสดงทุกหมวดหมู่
            </button>
          )}
        </div>

        {/* Mobile: Horizontal Scroll Rail | Desktop: Structured 8-Column Grid */}
        <div className="flex lg:grid lg:grid-cols-8 gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 snap-x snap-mandatory no-scrollbar">
          {categories.map((category) => {
            const isSelected = selectedCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  handleSelect(isSelected ? null : category.id)
                }
                className={`group snap-start shrink-0 w-[104px] sm:w-[116px] lg:w-auto flex flex-col items-center text-center rounded-xl border p-3 transition active:scale-[0.98] ${
                  isSelected
                    ? 'border-[#04A148] bg-[#EFFAF3] ring-2 ring-[#04A148]/20'
                    : 'border-[#E5ECE8] bg-[#FAFDFB] hover:border-[#04A148]/45 hover:bg-white'
                }`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl mb-2 transition group-hover:scale-105 ${category.accentBg} ${category.accentText}`}
                >
                  <CategoryIcon iconKey={category.iconKey} className="w-5 h-5" />
                </span>
                <span className="text-xs font-extrabold text-[#0C2918] leading-tight line-clamp-2">
                  {category.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
