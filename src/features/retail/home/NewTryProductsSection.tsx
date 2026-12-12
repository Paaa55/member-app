/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { calculateDiscountPercent, Product } from '@/types/retail';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconArrowLeft, IconChevronRight } from '@/components/ui/Icons';

interface NewTryProductsSectionProps {
  products: Product[];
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
      className="bg-white py-9 sm:py-12 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Clean Section Heading */}
        <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b border-[#E7EFEA]">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="new-arrivals-heading"
              className="text-lg sm:text-xl font-extrabold text-[#027A36] tracking-tight"
            >
              มีอะไรใหม่ อยากให้ลอง
            </h2>
            <span className="text-[11px] font-semibold text-[#687E71]">
              (ตัวอย่างสินค้า DEMO)
            </span>
          </div>

          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="inline-flex items-center gap-0.5 text-xs font-bold text-[#5A6E62] hover:text-[#027A36] transition shrink-0"
          >
            <span>ดูทั้งหมด</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-Column Square Visual Product Showcase with Clean Prev/Next Carousel Controls */}
        <div className="relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {currentProducts.map((product) => {
              const discount = calculateDiscountPercent(
                product.originalPrice,
                product.promoPrice,
              );
              const displayPrice = product.promoPrice ?? product.price;
              const hasPromo =
                typeof product.originalPrice === 'number' &&
                typeof product.promoPrice === 'number' &&
                product.promoPrice < product.originalPrice;

              return (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F6F7F6] border border-[#EAEFEE]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={400}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    {discount !== null ? (
                      <span className="absolute top-2.5 left-2.5 rounded bg-[#E61E2A] px-2 py-0.5 text-[11px] font-black text-white tabular-nums">
                        -{discount}%
                      </span>
                    ) : (
                      product.promoBadge && (
                        <span className="absolute top-2.5 left-2.5 rounded bg-[#027A36] px-2 py-0.5 text-[10px] font-extrabold text-white">
                          {product.promoBadge}
                        </span>
                      )
                    )}
                  </div>

                  <div className="pt-3 space-y-1">
                    <h3 className="text-sm font-extrabold text-[#0C2918] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#617569]">
                      {product.categoryName} · {product.unitLabel}
                    </p>
                    {typeof displayPrice === 'number' && (
                      <div className="pt-0.5 flex items-baseline gap-2">
                        <span
                          className={`text-base font-black tabular-nums ${
                            hasPromo ? 'text-[#E61E2A]' : 'text-[#027A36]'
                          }`}
                        >
                          ฿{displayPrice.toLocaleString('th-TH')}
                        </span>
                        {hasPromo && typeof product.originalPrice === 'number' && (
                          <span className="text-xs text-gray-400 line-through tabular-nums">
                            ฿{product.originalPrice.toLocaleString('th-TH')}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {totalPages > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="สินค้าชุดก่อนหน้า"
                className="hidden md:flex absolute -left-4 top-[36%] -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full bg-white border border-[#D7E4DC] text-[#0C2918] shadow-md hover:border-[#04A148] hover:text-[#027A36] transition"
              >
                <IconArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="สินค้าชุดถัดไป"
                className="hidden md:flex absolute -right-4 top-[36%] -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full bg-white border border-[#D7E4DC] text-[#0C2918] shadow-md hover:border-[#04A148] hover:text-[#027A36] transition"
              >
                <IconChevronRight className="w-4 h-4" />
              </button>

              {/* Mobile / Tablet Compact Page Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`สินค้าหน้า ${idx + 1}`}
                    onClick={() => setPage(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === page
                        ? 'w-6 bg-[#04A148]'
                        : 'w-2 bg-[#CFDCD4] hover:bg-[#82C39C]'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
