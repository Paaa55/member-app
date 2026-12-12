'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/retail/ProductCard';
import { IconChevronRight, IconPin } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { Product, ProductCategory } from '@/types/retail';

interface FeaturedProductsSectionProps {
  products: Product[];
  categories: ProductCategory[];
  selectedCategoryId: string | null;
  onClearCategory: () => void;
}

type ShowcaseFilter = 'all' | 'new-arrival' | 'recommended';

const SHOWCASE_TABS: { id: ShowcaseFilter; label: string }[] = [
  { id: 'all', label: 'สินค้าเด่นทั้งหมด' },
  { id: 'new-arrival', label: 'สินค้ามาใหม่' },
  { id: 'recommended', label: 'สินค้าแนะนำ' },
];

export default function FeaturedProductsSection({
  products,
  categories,
  selectedCategoryId,
  onClearCategory,
}: FeaturedProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseFilter>('all');

  const selectedCategory = useMemo(
    () => categories.find((cat) => cat.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  const visibleProducts = useMemo(() => {
    let list = products;
    if (selectedCategoryId) {
      list = list.filter((p) => p.categoryId === selectedCategoryId);
    }
    if (activeTab !== 'all') {
      list = list.filter((p) => p.tags.includes(activeTab));
    }
    return list.slice(0, 8);
  }, [products, selectedCategoryId, activeTab]);

  return (
    <section
      id="featured-products"
      aria-labelledby="home-featured-products-heading"
      className="bg-white py-10 sm:py-14 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header & Interactive Showcase Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="h-1.5 w-5 rounded-full bg-[#04A148]" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#027A36]">
                สินค้าแนะนำ &amp; สินค้ามาใหม่
              </span>
              <span className="rounded bg-[#F0F7F3] border border-[#D4E4DA] px-2 py-0.5 text-[10px] font-bold text-[#3D5B4A]">
                ตัวอย่างแคตตาล็อก · DEMO
              </span>
            </div>
            <h2
              id="home-featured-products-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight"
            >
              {selectedCategory
                ? `สินค้าในหมวด ${selectedCategory.name}`
                : 'สินค้ามาใหม่ & แนะนำประจำร้าน'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="กรองสินค้าแนะนำและมาใหม่"
              className="inline-flex rounded-lg bg-[#F1F5F3] p-1"
            >
              {SHOWCASE_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      isSelected
                        ? 'bg-white text-[#027A36] shadow-2xs'
                        : 'text-[#4A6254] hover:text-[#0C2918]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {selectedCategory && (
              <button
                type="button"
                onClick={onClearCategory}
                className="rounded-lg border border-[#04A148]/30 bg-[#EFFAF3] px-3 py-1.5 text-xs font-bold text-[#027A36] hover:bg-[#E1F5E8] transition"
              >
                ล้างหมวด: {selectedCategory.shortName} ×
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#DCE6E0] bg-[#FAFDFB] p-8 text-center space-y-3">
            <p className="text-sm font-bold text-[#0C2918]">
              ยังไม่มีสินค้าตัวอย่างในตัวกรองนี้
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                onClearCategory();
              }}
              className="inline-flex items-center rounded-lg bg-[#027A36] px-4 py-2 text-xs font-bold text-white hover:bg-[#025625] transition"
            >
              แสดงสินค้าตัวอย่างทั้งหมด
            </button>
          </div>
        )}

        {/* Transparent Non-Purchasable Demo Merchandising Footer */}
        <div className="rounded-xl bg-[#F4F8F5] border border-[#DCE7E0] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#3E584A]">
          <p>
            <span className="font-extrabold text-[#0C2918]">หมายเหตุ (DEMO):</span>{' '}
            สินค้าและราคาที่แสดงเป็นข้อมูลตัวอย่างสำหรับหน้าร้าน ยังไม่เปิดสั่งซื้อออนไลน์ —
            เลือกซื้อสินค้าจริงได้ที่สาขาเตือนใจทุกสาขา
          </p>
          <Link
            href={RETAIL_ROUTES.BRANCHES}
            className="inline-flex items-center gap-1 font-extrabold text-[#027A36] hover:text-[#025625] shrink-0"
          >
            <IconPin className="w-3.5 h-3.5" />
            <span>เช็กสาขาใกล้ฉัน</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
