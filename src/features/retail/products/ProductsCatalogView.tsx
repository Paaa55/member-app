'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CATALOG_20_CATEGORIES,
  CATALOG_20_PRODUCTS,
  Catalog20CategoryId,
} from '@/data/retail/products20Catalog';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { RETAIL_ROUTES } from '@/lib/routes';
import {
  IconClose,
  IconPin,
  IconSearch,
  IconShoppingBag,
  IconShoppingCart,
} from '@/components/ui/Icons';

export default function ProductsCatalogView() {
  const [selectedCategory, setSelectedCategory] = useState<Catalog20CategoryId>('all');
  const [keyword, setKeyword] = useState('');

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
    return CATALOG_20_PRODUCTS.filter((item) => {
      const matchCategory = selectedCategory === 'all' || item.categoryId === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, keyword]);

  const activeCategoryObj =
    CATALOG_20_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? CATALOG_20_CATEGORIES[0];

  return (
    <main className="flex-1 bg-[#F8FAF9] text-[#112418]">
      {/* Storefront Header Banner: ร้านทุกอย่าง 20 */}
      <section className="bg-white border-b border-[#E3ECE6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#5A7264] mb-3">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href={RETAIL_ROUTES.HOME} className="hover:text-[#027A36] transition">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#027A36] font-bold">
                สินค้า
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#E61E2A] px-3 py-0.5 text-xs font-black text-[#FFF08A] tracking-wide shadow-xs">
                  ทุกอย่าง 20 บาท
                </span>
                <span className="inline-flex items-center rounded-full bg-[#FEF3C7] border border-[#FDE68A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400E]">
                  DEMO CATALOG
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight">
                แคตตาล็อกสินค้าร้านทุกอย่าง 20
              </h1>
              <p className="text-xs sm:text-sm text-[#4A6254]">
                รวมของใช้จำเป็นในชีวิตประจำวัน แบ่งตามหมวดหมู่ ราคาเดียว 20 บาททุกชิ้น (ข้อมูลตัวอย่าง · ระบบสั่งซื้อออนไลน์ยังไม่เปิดให้บริการ)
              </p>
            </div>

            {/* Disabled Shopping Cart Summary Button */}
            <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="ระบบตะกร้าสินค้าออนไลน์ยังไม่เปิดให้บริการ"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4DFD8] bg-[#EFF4F1] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#7C8F84] cursor-not-allowed select-none opacity-80"
              >
                <IconShoppingCart className="w-4 h-4 shrink-0" />
                <span>ตะกร้าสินค้า</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D7E2DC] px-1.5 text-[11px] font-extrabold text-[#62756B]">
                  0
                </span>
                <span className="rounded bg-[#E2EAE5] px-1.5 py-0.5 text-[10px] font-bold text-[#6E8277]">
                  เร็ว ๆ นี้
                </span>
              </button>
              <span className="text-[11px] text-[#6D8176]">
                ปุ่มซื้อและตะกร้าปิดใช้งานชั่วคราว (Preview Only)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter & Quick Catalog Search */}
      <section
        aria-label="หมวดหมู่สินค้าและตัวกรอง"
        className="sticky top-[68px] lg:top-[72px] z-30 bg-white/95 backdrop-blur-xs border-b border-[#E5EEE8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {/* Horizontal Scrollable Category Pills */}
            <div
              role="tablist"
              aria-label="หมวดหมู่สินค้าร้านทุกอย่าง 20"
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

            {/* Quick Local Filter Input */}
            <div className="relative w-full sm:w-64 shrink-0">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#027A36]">
                <IconSearch className="w-3.5 h-3.5" />
              </span>
              <input
                type="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="กรองชื่อสินค้าตัวอย่าง..."
                aria-label="กรองสินค้าตัวอย่างในหน้านี้"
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
        </div>
      </section>

      {/* Catalog Grid */}
      <section aria-label="รายการสินค้าทุกอย่าง 20 บาท" className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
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
            ราคาเดียว ฿20 ทุกชิ้น (สินค้าตัวอย่าง DEMO)
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#DFEAE3] bg-white px-6 py-12 text-center space-y-3">
            <p className="text-sm font-extrabold text-[#0C2918]">
              ไม่พบสินค้าตัวอย่างที่ตรงกับ &ldquo;{keyword}&rdquo;
            </p>
            <p className="text-xs text-[#5A7063]">
              ลองล้างคำกรองหรือเลือกหมวดหมู่อื่นเพื่อดูสินค้าทุกอย่าง 20 บาททั้งหมด
            </p>
            <button
              type="button"
              onClick={() => {
                setKeyword('');
                setSelectedCategory('all');
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#027A36] px-4 py-2 text-xs font-bold text-white hover:bg-[#025625] transition"
            >
              แสดงสินค้าทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col rounded-2xl border border-[#E2ECE6] bg-white overflow-hidden shadow-[0_2px_10px_rgba(12,41,24,0.04)] hover:border-[#B6DAC5] transition"
              >
                {/* 1:1 Product Image */}
                <div className="relative aspect-square bg-[#F6FAF7] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain p-2.5 transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {/* Top-Left DEMO Tag */}
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-white/95 border border-[#DCE6E0] px-1.5 py-0.5 text-[10px] font-extrabold text-[#4E6458] shadow-2xs">
                    DEMO
                  </span>

                  {/* Optional Promo Tag (Bottom-Left) */}
                  {product.badge && (
                    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#027A36] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col p-3 sm:p-3.5">
                  <span className="text-[10px] font-bold text-[#027A36]">
                    {product.categoryName}
                  </span>

                  <h3 className="mt-1 text-xs sm:text-sm font-bold text-[#0C2918] leading-snug line-clamp-2 min-h-[2.3rem] sm:min-h-[2.6rem]">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-[11px] text-[#6B8074]">
                    {product.unitLabel} · <span className="font-mono text-[10px]">{product.sku}</span>
                  </p>

                  {/* Price Row */}
                  <div className="mt-2.5 flex items-baseline justify-between gap-1 pt-2 border-t border-[#EFF5F1]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg sm:text-xl font-black text-[#E61E2A] leading-none">
                        ฿{product.price}
                      </span>
                      <span className="text-[10px] font-semibold text-[#6E8277]">
                        / {product.unitLabel}
                      </span>
                    </div>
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
            ))}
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
