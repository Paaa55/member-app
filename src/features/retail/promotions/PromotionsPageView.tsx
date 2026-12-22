/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/retail/ProductCard';
import { Product, Promotion, PromotionCategory } from '@/types/retail';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import {
  fetchPublicPromotions,
  mapCmsPromotionToRetail,
} from '@/services/cmsApi';
import { getApiBaseUrl } from '@/services/apiClient';
import {
  IconCalendar,
  IconCheck,
  IconChevronRight,
  IconCrown,
  IconPin,
  IconTag,
} from '@/components/ui/Icons';

interface PromotionsPageViewProps {
  dealProducts: Product[];
}

const CATEGORY_TABS: { id: PromotionCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'hot-deal', label: 'โปรโมชั่นแรง' },
  { id: 'member', label: 'สิทธิพิเศษสมาชิก' },
  { id: 'savings', label: 'แพ็กประหยัด' },
  { id: 'seasonal', label: 'แคมเปญตามฤดูกาล' },
];

export default function PromotionsPageView({
  dealProducts,
}: PromotionsPageViewProps) {
  const [livePromotions, setLivePromotions] = useState<Promotion[]>([]);
  const [isLoadingCms, setIsLoadingCms] = useState<boolean>(() => Boolean(getApiBaseUrl()));
  const [activeCategory, setActiveCategory] = useState<PromotionCategory>('all');

  useEffect(() => {
    if (!getApiBaseUrl()) return;
    const controller = new AbortController();
    void fetchPublicPromotions('RETAIL', controller.signal)
      .then((items) => {
        if (!controller.signal.aborted) {
          setLivePromotions(items.map(mapCmsPromotionToRetail));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCms(false);
        }
      });
    return () => controller.abort();
  }, []);

  const featuredPromo = useMemo(
    () => livePromotions.find((item) => item.featured) ?? livePromotions[0] ?? null,
    [livePromotions],
  );

  const filteredPromotions = useMemo(() => {
    if (activeCategory === 'all') {
      return livePromotions;
    }
    return livePromotions.filter((item) => item.category === activeCategory);
  }, [livePromotions, activeCategory]);

  const campaignList =
    activeCategory === 'all' && featuredPromo
      ? filteredPromotions.filter((item) => item.id !== featuredPromo.id)
      : filteredPromotions;

  return (
    <main className="flex-1 bg-white">
      {/* Commercial Promotions Header Banner */}
      <section className="bg-[#FFF7F7] border-b border-[#F2D9DC] py-8 sm:py-11">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#5C6B62]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={RETAIL_ROUTES.HOME} className="hover:text-[#027A36] transition">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#C81622] font-extrabold">
                โปรโมชั่นและดีลสินค้า
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded bg-[#E61E2A] px-2.5 py-0.5 text-[11px] font-black text-white">
                  <IconTag className="w-3.5 h-3.5" />
                  <span>HOT PROMOTIONS</span>
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0C2918] tracking-tight">
                โปรโมชั่นแรง &amp; ดีลสินค้าสุดคุ้ม
              </h1>
              <p className="text-sm sm:text-base text-[#4A6254] leading-relaxed">
                รวมแคมเปญส่วนลด ดีลสินค้าประจำสัปดาห์ และสิทธิพิเศษสำหรับสมาชิก TJ Member
                ที่ร่วมรายการทุกสาขาเตือนใจพาณิชย์
              </p>
            </div>

            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="inline-flex items-center gap-2 self-start md:self-end rounded-lg bg-[#027A36] hover:bg-[#025625] px-5 py-2.5 text-sm font-bold text-white transition shrink-0"
            >
              <IconCrown className="w-4 h-4 text-[#FFF08A]" />
              <span>รับสิทธิ์ผ่าน TJ Member</span>
            </a>
          </div>

          {/* Promotional Category Filter Tabs */}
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
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition ${
                    isSelected
                      ? 'bg-[#C81622] text-white shadow-2xs'
                      : 'bg-white text-[#294335] border border-[#E4D5D7] hover:border-[#C81622]/45 hover:text-[#C81622]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* Featured Campaign Spotlight */}
        {activeCategory === 'all' && isLoadingCms && (
          <section aria-label="กำลังโหลดแคมเปญไฮไลต์" aria-busy="true">
            <div className="h-4 w-40 rounded tj-skeleton mb-3" />
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl border border-[#E5EFE9] bg-white">
              <div className="lg:col-span-6">
                <div className="h-full w-full aspect-[640/340] lg:aspect-auto lg:min-h-[340px] tj-skeleton" />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="h-5 w-24 rounded tj-skeleton" />
                    <span className="h-4 w-32 rounded tj-skeleton" />
                  </div>
                  <div className="h-8 w-4/5 rounded-lg tj-skeleton" />
                  <div className="space-y-2">
                    <div className="h-4 w-full rounded tj-skeleton" />
                    <div className="h-4 w-5/6 rounded tj-skeleton" />
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="h-4 w-3/4 rounded tj-skeleton" />
                    <div className="h-4 w-2/3 rounded tj-skeleton" />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="h-10 w-36 rounded-lg tj-skeleton" />
                  <span className="h-10 w-36 rounded-lg tj-skeleton" />
                </div>
              </div>
            </div>
          </section>
        )}

        {activeCategory === 'all' && !isLoadingCms && featuredPromo && (
          <section aria-labelledby="featured-promo-heading">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81622] mb-3">
              แคมเปญไฮไลต์ประจำเดือน
            </p>
            <article className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl border border-[#ECCFD2] bg-[#FFFDFD]">
              <div className="lg:col-span-6 bg-[#E9F7EF]">
                <img
                  src={featuredPromo.image}
                  alt={featuredPromo.imageAlt}
                  width={640}
                  height={340}
                  className="block h-full w-full aspect-[640/340] lg:aspect-auto object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded bg-[#E61E2A] px-2.5 py-0.5 text-xs font-extrabold text-white">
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

                  <ul className="space-y-1.5 pt-1">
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#027A36] hover:bg-[#025625] px-5 py-2.5 text-sm font-bold text-white transition"
                  >
                    <IconPin className="w-4 h-4" />
                    <span>ค้นหาสาขาใกล้ฉัน</span>
                  </Link>
                  <a
                    href={MINIAPP_ROUTES.ENTRY}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-[#F2FAF5] border border-[#04A148]/30 px-5 py-2.5 text-sm font-bold text-[#027A36] transition"
                  >
                    <span>เปิดบัตร TJ Member</span>
                    <IconChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Promotional Product Deals Showcase */}
        {dealProducts.length > 0 &&
          (activeCategory === 'all' || activeCategory === 'hot-deal') && (
            <section aria-labelledby="promo-product-deals-heading" className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2
                    id="promo-product-deals-heading"
                    className="text-xl sm:text-2xl font-extrabold text-[#0C2918]"
                  >
                    สินค้าจัดรายการลดราคาพิเศษ
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A6254] mt-0.5">
                    ตัวอย่างรายการสินค้าโปรโมชั่น (DEMO) — ตรวจสอบราคาจริงและสต็อกได้ที่สาขาใกล้คุณ
                  </p>
                </div>
                <span className="self-start sm:self-end text-xs font-bold text-[#C81622]">
                  {dealProducts.length} รายการตัวอย่าง
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                {dealProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant="deal" />
                ))}
              </div>
            </section>
          )}

        {/* Campaign Promotions Grid */}
        <section aria-label="แคมเปญโปรโมชั่นทั้งหมด">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C2918]">
              {activeCategory === 'all'
                ? 'แคมเปญและสิทธิพิเศษทั้งหมด'
                : CATEGORY_TABS.find((t) => t.id === activeCategory)?.label}
            </h2>
            <span className="text-xs font-bold text-[#4A6254]">
              {isLoadingCms ? (
                <span className="inline-block h-4 w-16 rounded tj-skeleton align-middle" />
              ) : (
                `${campaignList.length} แคมเปญ`
              )}
            </span>
          </div>

          {isLoadingCms ? (
            <div
              aria-label="กำลังโหลดแคมเปญโปรโมชั่น"
              aria-busy="true"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#DCE6E0] bg-white"
                >
                  <div className="w-full aspect-[640/340] tj-skeleton" />
                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="h-5 w-20 rounded tj-skeleton" />
                        <span className="h-3.5 w-24 rounded tj-skeleton" />
                      </div>
                      <div className="h-6 w-5/6 rounded tj-skeleton" />
                      <div className="space-y-1.5">
                        <div className="h-3.5 w-full rounded tj-skeleton" />
                        <div className="h-3.5 w-4/5 rounded tj-skeleton" />
                      </div>
                      <div className="space-y-1.5 pt-1">
                        <div className="h-3.5 w-3/4 rounded tj-skeleton" />
                        <div className="h-3.5 w-2/3 rounded tj-skeleton" />
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#EDF3EF] flex items-center justify-between">
                      <span className="h-3.5 w-20 rounded tj-skeleton" />
                      <span className="h-3.5 w-24 rounded tj-skeleton" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : campaignList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBE0D3] bg-[#F8FCF9] py-12 px-6 text-center">
              <p className="text-sm font-extrabold text-[#1E3B2B]">
                ยังไม่มีแคมเปญโปรโมชั่นในหมวดหมู่นี้
              </p>
              <p className="mt-1 text-xs text-[#5A7264]">
                โปรโมชั่นล่าสุดจะแสดงที่นี่ทันทีเมื่อมีการเปิดใช้งานจากระบบหลังบ้าน
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {campaignList.map((promo) => (
                <article
                  key={promo.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#DCE6E0] bg-white hover:border-[#04A148]/45 transition"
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
                          className={`rounded px-2.5 py-0.5 text-[11px] font-extrabold ${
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
          )}
        </section>
      </div>
    </main>
  );
}
