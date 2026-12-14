'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Catalog20Product,
  getCatalogDiscountPercent,
} from '@/data/retail/products20Catalog';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconArrowLeft, IconChevronRight, IconSparkle } from '@/components/ui/Icons';
import RevealOnScroll from '@/components/retail/RevealOnScroll';

interface NewTryProductsSectionProps {
  products: Catalog20Product[];
}

export default function NewTryProductsSection({ products }: NewTryProductsSectionProps) {
  const [page, setPage] = useState(0);
  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const currentProducts = products.slice(page * pageSize, page * pageSize + pageSize);

  const handlePrev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setPage((prev) => (prev + 1) % totalPages);

  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-heading"
      className="bg-white py-10 sm:py-13 scroll-mt-24"
    >
      <RevealOnScroll direction="up" className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Elevated Retail Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-[#E5EFE9]">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#027A36]">
              <IconSparkle className="w-3 h-3" />
              <span>TUENJAI CATALOG · DEMO</span>
            </span>
            <h2
              id="new-arrivals-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0C2918] tracking-tight"
            >
              สินค้าคัดสรร <span className="text-[#027A36]">ครบดีทุกหมวด</span>
            </h2>
          </div>

          <Link
            href={RETAIL_ROUTES.PRODUCTS}
            className="tj-sheen group inline-flex items-center gap-1 rounded-full border border-[#CBE4D5] bg-[#F5FBF7] hover:bg-[#027A36] hover:text-white hover:border-[#027A36] px-4 py-1.5 text-xs font-bold text-[#027A36] transition shrink-0"
          >
            <span>ดูสินค้าทั้งหมด ({products.length})</span>
            <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* 4-Column Clickable Mixed-Price Product Cards -> /products/[slug] */}
        <div className="relative">
          <div key={page} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 tj-slide-fade">
            {currentProducts.map((product, idx) => {
              const discount = getCatalogDiscountPercent(product);
              const hasPromo =
                discount !== null &&
                typeof product.originalPrice === 'number' &&
                product.originalPrice > product.price;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="tj-tile-enter group flex flex-col rounded-2xl border border-[#E4EEE8] bg-white overflow-hidden shadow-[0_3px_14px_rgba(12,41,24,0.04)] hover:border-[#04A148]/55 hover:-translate-y-1.5 hover:shadow-[0_18px_34px_rgba(4,161,72,0.15)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F6FAF7]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-3.5 group-hover:scale-[1.08] group-hover:-rotate-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />

                    {discount !== null ? (
                      <span className="absolute top-2.5 left-2.5 rounded-md bg-[#E61E2A] px-2 py-0.5 text-[11px] font-black text-white shadow-xs tabular-nums">
                        -{discount}%
                      </span>
                    ) : (
                      product.badge && (
                        <span className="absolute top-2.5 left-2.5 rounded-md bg-[#027A36] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                          {product.badge}
                        </span>
                      )
                    )}

                    <span className="absolute top-2.5 right-2.5 rounded bg-white/95 border border-[#DCE6E0] px-1.5 py-0.5 text-[9px] font-extrabold text-[#536B5E]">
                      DEMO
                    </span>
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-[#027A36]">
                        {product.categoryName}
                      </span>
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-snug line-clamp-2 transition">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-[#647B6E]">{product.unitLabel}</p>
                    </div>

                    <div className="pt-2 border-t border-[#EFF5F1] flex items-baseline justify-between gap-1">
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`text-base sm:text-lg font-black tabular-nums ${
                            hasPromo ? 'text-[#E61E2A]' : 'text-[#027A36]'
                          }`}
                        >
                          ฿{product.price.toLocaleString('th-TH')}
                        </span>
                        {hasPromo && typeof product.originalPrice === 'number' && (
                          <span className="text-xs text-gray-400 line-through tabular-nums">
                            ฿{product.originalPrice.toLocaleString('th-TH')}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#027A36] group-hover:translate-x-0.5 transition">
                        <span>ดูสินค้า</span>
                        <IconChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {totalPages > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="สินค้าชุดก่อนหน้า"
                className="hidden md:flex absolute -left-4 top-[42%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white border border-[#D7E4DC] text-[#0C2918] shadow-md hover:border-[#04A148] hover:text-[#027A36] transition"
              >
                <IconArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="สินค้าชุดถัดไป"
                className="hidden md:flex absolute -right-4 top-[42%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white border border-[#D7E4DC] text-[#0C2918] shadow-md hover:border-[#04A148] hover:text-[#027A36] transition"
              >
                <IconChevronRight className="w-4 h-4" />
              </button>

              <div className="mt-6 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`สินค้าหน้า ${idx + 1}`}
                    onClick={() => setPage(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === page
                        ? 'w-7 bg-[#04A148]'
                        : 'w-2 bg-[#CFDCD4] hover:bg-[#82C39C]'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
