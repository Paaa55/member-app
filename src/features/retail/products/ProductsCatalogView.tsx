'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CATALOG_20_CATEGORIES,
  CATALOG_20_PRODUCTS,
  Catalog20CategoryId,
  getCatalogDiscountPercent,
} from '@/data/retail/products20Catalog';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { RETAIL_ROUTES } from '@/lib/routes';
import {
  IconChevronRight,
  IconClose,
  IconPin,
  IconSearch,
  IconShoppingBag,
  IconShoppingCart,
} from '@/components/ui/Icons';

type PriceBandId = 'all' | 'under50' | 'mid' | 'over100' | 'promo';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const VALID_CATEGORY_IDS = new Set<Catalog20CategoryId>(
  CATALOG_20_CATEGORIES.map((c) => c.id),
);

const PRICE_BANDS: { id: PriceBandId; label: string }[] = [
  { id: 'all', label: 'ทุกราคา' },
  { id: 'under50', label: '฿20 – ฿50' },
  { id: 'mid', label: '฿51 – ฿100' },
  { id: 'over100', label: '฿100 ขึ้นไป' },
  { id: 'promo', label: 'กำลังลดราคา' },
];

export default function ProductsCatalogView() {
  const [selectedCategory, setSelectedCategory] = useState<Catalog20CategoryId>('all');
  const [priceBand, setPriceBand] = useState<PriceBandId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [keyword, setKeyword] = useState('');

  // Read optional ?category=... query param on client mount (keeps page static-friendly)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category') as Catalog20CategoryId | null;
    if (cat && VALID_CATEGORY_IDS.has(cat)) {
      queueMicrotask(() => setSelectedCategory(cat));
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<Catalog20CategoryId, number> = {
      all: CATALOG_20_PRODUCTS.length,
      kitchen: 0,
      home: 0,
      storage: 0,
      stationery: 0,
      personal: 0,
      tools: 0,
    };
    for (const item of CATALOG_20_PRODUCTS) {
      counts[item.categoryId] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = CATALOG_20_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) return false;

      if (priceBand === 'under50' && item.price > 50) return false;
      if (priceBand === 'mid' && (item.price <= 50 || item.price > 100)) return false;
      if (priceBand === 'over100' && item.price <= 100) return false;
      if (
        priceBand === 'promo' &&
        !(typeof item.originalPrice === 'number' && item.originalPrice > item.price)
      ) {
        return false;
      }

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, priceBand, sortBy, keyword]);

  const activeCategoryObj =
    CATALOG_20_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? CATALOG_20_CATEGORIES[0];

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setPriceBand('all');
    setSortBy('featured');
    setKeyword('');
  };

  return (
    <main className="flex-1 bg-[#F7FAF8] text-[#112418]">
      {/* Storefront Header Banner: Mixed-Price Retail Catalog */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#06381D] via-[#045228] to-[#027A36] text-white">
        <div className="absolute inset-0 tj-card-mesh opacity-20 pointer-events-none" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-[#FFF08A]/16 blur-3xl tj-float-slow"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-emerald-200/90 mb-3">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href={RETAIL_ROUTES.HOME} className="hover:text-white transition">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#FFF08A] font-bold">
                สินค้า
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#FFF08A] px-3 py-0.5 text-xs font-black text-[#062E18] shadow-xs">
                  ราคาเริ่มต้น ฿20 – ฿199
                </span>
                <span className="inline-flex items-center rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  DEMO CATALOG
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                แคตตาล็อกสินค้าเตือนใจ
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl">
                คัดสรรของใช้ในบ้าน เครื่องครัว จัดเก็บ เครื่องเขียน และอุปกรณ์ช่าง หลากหลายราคาคุ้มค่า — กดที่สินค้าเพื่อดูรายละเอียดครบถ้วน
              </p>
            </div>

            {/* Disabled Shopping Cart Summary Button */}
            <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="ระบบตะกร้าสินค้าออนไลน์ยังไม่เปิดให้บริการ"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/12 px-4 py-2.5 text-xs sm:text-sm font-bold text-white/70 cursor-not-allowed select-none backdrop-blur-xs"
              >
                <IconShoppingCart className="w-4 h-4 shrink-0" />
                <span>ตะกร้าสินค้า</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 text-[11px] font-extrabold text-white/80">
                  0
                </span>
                <span className="rounded bg-black/25 px-1.5 py-0.5 text-[10px] font-bold text-[#FFF08A]/90">
                  เร็ว ๆ นี้
                </span>
              </button>
              <span className="text-[11px] text-emerald-200/80">
                ปุ่มซื้อและตะกร้าปิดใช้งานชั่วคราว (Preview Only)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category + Price Band Filter Bar */}
      <section
        aria-label="หมวดหมู่สินค้าและตัวกรอง"
        className="sticky top-[68px] lg:top-[72px] z-30 bg-white/95 backdrop-blur-xs border-b border-[#E5EEE8] shadow-[0_2px_10px_rgba(12,41,24,0.03)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 space-y-2.5">
          {/* Row 1: Category Tabs + Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div
              role="tablist"
              aria-label="หมวดหมู่สินค้าเตือนใจ"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
            >
              {CATALOG_20_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition shrink-0 ${
                      active
                        ? 'bg-[#027A36] text-white shadow-xs'
                        : 'bg-[#F2F7F4] text-[#354E40] hover:bg-[#E4F2EA] hover:text-[#027A36]'
                    }`}
                  >
                    <span>{category.shortName}</span>
                    <span
                      className={`inline-flex items-center justify-center rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-[#5B7265]'
                      }`}
                    >
                      {categoryCounts[category.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#027A36]">
                <IconSearch className="w-3.5 h-3.5" />
              </span>
              <input
                type="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="ค้นหาชื่อสินค้า รหัส หรือหมวดหมู่..."
                aria-label="ค้นหาสินค้าตัวอย่างในหน้านี้"
                className="w-full h-9 rounded-full border border-[#D4E2DA] bg-[#F7FAF8] pl-8 pr-8 text-xs font-medium text-[#0C2918] placeholder:text-[#6E8477] focus:border-[#04A148] focus:bg-white focus:outline-none transition"
              />
              {keyword && (
                <button
                  type="button"
                  onClick={() => setKeyword('')}
                  aria-label="ล้างคำค้นหา"
                  className="absolute inset-y-0 right-2 my-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#DCE6E0] text-[#3B5245] hover:bg-[#C9D8CF]"
                >
                  <IconClose className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Row 2: Price Range Chips + Sort */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFF5F1]">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[11px] font-bold text-[#5A7264] shrink-0 mr-1">ช่วงราคา:</span>
              {PRICE_BANDS.map((band) => {
                const active = priceBand === band.id;
                return (
                  <button
                    key={band.id}
                    type="button"
                    onClick={() => setPriceBand(band.id)}
                    className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition shrink-0 ${
                      active
                        ? band.id === 'promo'
                          ? 'bg-[#E61E2A] text-white'
                          : 'bg-[#0C2918] text-white'
                        : 'bg-[#F4F8F5] text-[#455E50] hover:bg-[#E7F3EC]'
                    }`}
                  >
                    {band.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] shrink-0">
              <label htmlFor="catalog-sort" className="font-bold text-[#5A7264]">
                เรียงตาม:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-lg border border-[#D4E2DA] bg-white px-2.5 py-1 text-[11px] font-bold text-[#0C2918] focus:border-[#04A148] focus:outline-none"
              >
                <option value="featured">แนะนำ</option>
                <option value="price-asc">ราคาต่ำ → สูง</option>
                <option value="price-desc">ราคาสูง → ต่ำ</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section aria-label="รายการสินค้าเตือนใจ" className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0C2918]">
              {activeCategoryObj.name}
            </h2>
            <span className="rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-xs font-extrabold text-[#027A36]">
              {filteredProducts.length} รายการ
            </span>
          </div>
          <p className="text-[11px] font-semibold text-[#60766A]">
            กดที่สินค้าเพื่อดูรายละเอียด สเปก และแต้มสมาชิก TJ Member
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#DFEAE3] bg-white px-6 py-12 text-center space-y-3">
            <p className="text-sm font-extrabold text-[#0C2918]">
              ไม่พบสินค้าที่ตรงกับเงื่อนไขที่เลือก
            </p>
            <p className="text-xs text-[#5A7063]">
              ลองล้างตัวกรองราคาหรือเลือกดูสินค้าทุกหมวดหมู่
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center justify-center rounded-full bg-[#027A36] px-4 py-2 text-xs font-bold text-white hover:bg-[#025625] transition"
            >
              แสดงสินค้าทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredProducts.map((product, idx) => {
              const discountPercent = getCatalogDiscountPercent(product);
              const detailHref = `/products/${product.slug}`;

              return (
                <article
                  key={product.id}
                  style={{ animationDelay: `${Math.min(idx, 7) * 40}ms` }}
                  className="tj-tile-enter group flex flex-col rounded-2xl border border-[#E2ECE6] bg-white overflow-hidden shadow-[0_2px_12px_rgba(12,41,24,0.04)] hover:border-[#04A148]/55 hover:-translate-y-1.5 hover:shadow-[0_18px_32px_rgba(4,161,72,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {/* Clickable 1:1 Product Image -> /products/[slug] */}
                  <Link
                    href={detailHref}
                    className="relative block aspect-square bg-[#F6FAF7] overflow-hidden"
                    aria-label={`ดูรายละเอียด ${product.name}`}
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.05]"
                    />

                    {/* Top-Left DEMO Tag */}
                    <span className="absolute top-2.5 left-2.5 rounded-md bg-white/95 border border-[#DCE6E0] px-1.5 py-0.5 text-[10px] font-extrabold text-[#4E6458] shadow-2xs">
                      DEMO
                    </span>

                    {/* Top-Right Discount Badge */}
                    {discountPercent !== null && (
                      <span className="absolute top-2.5 right-2.5 rounded-md bg-[#E61E2A] px-2 py-0.5 text-[10px] font-black text-white shadow-xs tabular-nums">
                        -{discountPercent}%
                      </span>
                    )}

                    {/* Optional Promo Tag (Bottom-Left) */}
                    {product.badge && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#027A36] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                        {product.badge}
                      </span>
                    )}
                  </Link>

                  {/* Product Body */}
                  <div className="flex flex-1 flex-col p-3 sm:p-3.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold text-[#027A36] truncate">
                        {product.categoryName}
                      </span>
                      <span className="font-mono text-[10px] text-[#809488] shrink-0">
                        {product.sku}
                      </span>
                    </div>

                    <Link href={detailHref} className="mt-1 block">
                      <h3 className="text-xs sm:text-sm font-bold text-[#0C2918] group-hover:text-[#027A36] leading-snug line-clamp-2 min-h-[2.3rem] sm:min-h-[2.6rem] transition">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-1 text-[11px] text-[#6B8074]">{product.unitLabel}</p>

                    {/* Mixed Price Row + Detail Link */}
                    <div className="mt-2.5 flex items-baseline justify-between gap-1 pt-2 border-t border-[#EFF5F1]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg sm:text-xl font-black text-[#E61E2A] tabular-nums leading-none">
                          ฿{product.price.toLocaleString('th-TH')}
                        </span>
                        {typeof product.originalPrice === 'number' &&
                          product.originalPrice > product.price && (
                            <span className="text-[11px] text-[#8FA197] line-through tabular-nums">
                              ฿{product.originalPrice.toLocaleString('th-TH')}
                            </span>
                          )}
                      </div>

                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#027A36] hover:underline shrink-0"
                      >
                        <span>รายละเอียด</span>
                        <IconChevronRight className="w-3 h-3" />
                      </Link>
                    </div>

                    {/* Disabled E-Commerce Actions: Add to Cart + Buy Now */}
                    <div className="mt-3 grid grid-cols-5 gap-1.5">
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        aria-label={`เพิ่ม ${product.name} ลงตะกร้า (ยังไม่เปิดใช้งาน)`}
                        title="ระบบตะกร้าสินค้ายังไม่เปิดให้บริการ"
                        className="col-span-2 inline-flex items-center justify-center gap-1 rounded-xl border border-[#D4DFD8] bg-[#F2F6F4] py-2 px-2 text-[11px] font-bold text-[#8A9C92] cursor-not-allowed select-none"
                      >
                        <IconShoppingCart className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">ตะกร้า</span>
                      </button>

                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        aria-label={`ซื้อ ${product.name} (ยังไม่เปิดใช้งาน)`}
                        title="ระบบสั่งซื้อออนไลน์ยังไม่เปิดให้บริการ"
                        className="col-span-3 inline-flex items-center justify-center gap-1 rounded-xl bg-[#D7E2DC] py-2 px-2.5 text-[11px] sm:text-xs font-extrabold text-[#6E8177] cursor-not-allowed select-none"
                      >
                        <IconShoppingBag className="w-3.5 h-3.5 shrink-0" />
                        <span>ซื้อเลย</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Transparent Offline Shopping Callout */}
        <div className="mt-8 rounded-2xl border border-[#DCEAE1] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-extrabold text-[#0C2918]">
              *หมายเหตุ: แคตตาล็อกตัวอย่าง (DEMO) — ปุ่มซื้อและตะกร้าปิดใช้งานชั่วคราว
            </p>
            <p className="text-xs text-[#546B5E]">
              สินค้าจริงพร้อมจำหน่ายหน้าร้านที่สาขาเตือนใจทั้ง {TUENJAI_COMPANY_INFO.branchCount}{' '}
              สาขาทั่วภาคใต้
            </p>
          </div>

          <Link
            href={RETAIL_ROUTES.BRANCHES}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#027A36] hover:bg-[#025625] px-4 py-2 text-xs font-bold text-white transition shrink-0"
          >
            <IconPin className="w-4 h-4" />
            <span>ค้นหาสาขาใกล้ฉัน</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
