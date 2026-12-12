/* eslint-disable @next/next/no-img-element */
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { PromotionCategory, RetailPromotion } from '@/types/retail';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import {
  IconCalendar,
  IconCheck,
  IconChevronRight,
  IconCrown,
  IconPin,
} from '@/components/ui/Icons';

interface PromotionsPageViewProps {
  promotions: RetailPromotion[];
}

const CATEGORY_TABS: { id: PromotionCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'savings', label: 'สินค้าราคาพิเศษ' },
  { id: 'member', label: 'สิทธิพิเศษสมาชิก' },
  { id: 'seasonal', label: 'แคมเปญตามฤดูกาล' },
];

export default function PromotionsPageView({ promotions }: PromotionsPageViewProps) {
  const [activeCategory, setActiveCategory] = useState<PromotionCategory>('all');

  const featuredPromo = useMemo(
    () => promotions.find((item) => item.featured) ?? promotions[0] ?? null,
    [promotions],
  );

  const filteredPromotions = useMemo(() => {
    if (activeCategory === 'all') {
      return promotions;
    }
    return promotions.filter((item) => item.category === activeCategory);
  }, [promotions, activeCategory]);

  const gridPromotions =
    activeCategory === 'all' && featuredPromo
      ? filteredPromotions.filter((item) => item.id !== featuredPromo.id)
      : filteredPromotions;

  return (
    <main className="flex-1 bg-white">
      {/* Page Hero Banner */}
      <section className="bg-[#F3F9F5] border-b border-[#E1ECE5] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#4A6254]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={RETAIL_ROUTES.HOME} className="hover:text-[#027A36] transition">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#027A36] font-extrabold">
                โปรโมชั่น
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0C2918] tracking-tight">
                โปรโมชั่นและสิทธิพิเศษ
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#4A6254] leading-relaxed">
                อัปเดตแคมเปญสินค้าประหยัดประจำเดือน และสิทธิพิเศษเฉพาะสมาชิก TJ Member
                ที่ร่วมรายการทุกสาขาเตือนใจพาณิชย์
              </p>
            </div>

            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="inline-flex items-center gap-2 self-start md:self-end rounded-full bg-[#027A36] hover:bg-[#025625] px-5 py-2.5 text-sm font-bold text-white transition shrink-0"
            >
              <IconCrown className="w-4 h-4 text-[#FFF08A]" />
              <span>รับสิทธิ์ผ่าน TJ Member</span>
            </a>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="หมวดหมู่โปรโมชั่น"
            className="pt-2 flex flex-wrap gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
                    isSelected
                      ? 'bg-[#027A36] text-white shadow-xs'
                      : 'bg-white text-[#294335] border border-[#D4E6DB] hover:border-[#04A148]/50 hover:text-[#027A36]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Featured Promotion Spotlight (All view) */}
        {activeCategory === 'all' && featuredPromo && (
          <section aria-labelledby="featured-promo-heading">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#027A36] mb-4">
              โปรโมชั่นไฮไลต์ประจำเดือน
            </p>
            <article className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-[#D6E6DC] bg-[#FAFDFB]">
              <div className="lg:col-span-6 bg-[#E9F7EF]">
                <img
                  src={featuredPromo.image}
                  alt={featuredPromo.imageAlt}
                  width={640}
                  height={340}
                  className="block h-full w-full aspect-[640/340] lg:aspect-auto object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#FFF1F2] border border-[#E61E2A]/20 px-3 py-1 text-xs font-extrabold text-[#C81622]">
                      {featuredPromo.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36]">
                      <IconCalendar className="w-3.5 h-3.5" />
                      <span>{featuredPromo.periodLabel}</span>
                    </span>
                  </div>

                  <h2
                    id="featured-promo-heading"
                    className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] leading-snug"
                  >
                    {featuredPromo.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#4A6254] leading-relaxed">
                    {featuredPromo.summary}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {featuredPromo.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#1E3B2B]"
                      >
                        <IconCheck className="w-4 h-4 text-[#04A148] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={RETAIL_ROUTES.BRANCHES}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#027A36] hover:bg-[#025625] px-5 py-2.5 text-sm font-bold text-white transition"
                  >
                    <IconPin className="w-4 h-4" />
                    <span>ค้นหาสาขาใกล้ฉัน</span>
                  </Link>
                  <a
                    href={MINIAPP_ROUTES.ENTRY}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F2FAF5] border border-[#04A148]/25 px-5 py-2.5 text-sm font-bold text-[#027A36] transition"
                  >
                    <span>เปิดบัตร TJ Member</span>
                    <IconChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Promotions Grid */}
        <section aria-label="รายการโปรโมชั่นทั้งหมด">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C2918]">
              {activeCategory === 'all'
                ? 'โปรโมชั่นทั้งหมด'
                : CATEGORY_TABS.find((t) => t.id === activeCategory)?.label}
            </h2>
            <span className="text-xs font-bold text-[#4A6254]">
              {gridPromotions.length} รายการ
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridPromotions.map((promo) => (
              <article
                key={promo.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE1] bg-white hover:border-[#04A148]/40 transition"
              >
                <div className="bg-[#E9F7EF] overflow-hidden">
                  <img
                    src={promo.image}
                    alt={promo.imageAlt}
                    width={640}
                    height={340}
                    loading="lazy"
                    className="block w-full aspect-[640/340] object-cover"
                  />
                </div>

                <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          promo.memberOnly
                            ? 'bg-[#FEF9C3] text-[#854D0E]'
                            : 'bg-[#E9F7EF] text-[#027A36]'
                        }`}
                      >
                        {promo.badge}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-500">
                        {promo.periodLabel}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-[#0C2918] leading-snug">
                      {promo.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4A6254] leading-relaxed">
                      {promo.summary}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {promo.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#244232]"
                        >
                          <IconCheck className="w-3.5 h-3.5 text-[#04A148] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#EDF3EF] flex items-center justify-between text-xs font-bold">
                    <span className="text-[#4A6254]">{promo.categoryLabel}</span>
                    {promo.memberOnly ? (
                      <a
                        href={MINIAPP_ROUTES.ENTRY}
                        className="inline-flex items-center gap-1 text-[#027A36] hover:text-[#025625]"
                      >
                        <span>ใช้สิทธิ์สมาชิก</span>
                        <IconChevronRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={RETAIL_ROUTES.BRANCHES}
                        className="inline-flex items-center gap-1 text-[#027A36] hover:text-[#025625]"
                      >
                        <span>เช็กสาขาใกล้ฉัน</span>
                        <IconChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
