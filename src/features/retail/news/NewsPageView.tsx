/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { NewsCategory, RetailNewsArticle } from '@/types/retail';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconCalendar, IconChevronRight, IconTag } from '@/components/ui/Icons';
import { getApiBaseUrl } from '@/services/apiClient';
import { fetchPublicNews, mapCmsNewsToRetail } from '@/services/cmsApi';

const NEWS_TABS: { id: NewsCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'announcement', label: 'ข่าวประชาสัมพันธ์' },
  { id: 'activity', label: 'กิจกรรมหน้าร้าน' },
  { id: 'community', label: 'เพื่อชุมชน' },
];

export default function NewsPageView() {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('all');
  const [liveArticles, setLiveArticles] = useState<RetailNewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(() => Boolean(getApiBaseUrl()));

  useEffect(() => {
    if (!getApiBaseUrl()) return;
    const controller = new AbortController();

    fetchPublicNews(controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        setLiveArticles(items.map(mapCmsNewsToRetail));
        setIsLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const featuredArticle = useMemo(
    () => liveArticles.find((item) => item.featured) ?? liveArticles[0] ?? null,
    [liveArticles],
  );

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') {
      return liveArticles;
    }
    return liveArticles.filter((item) => item.category === activeCategory);
  }, [liveArticles, activeCategory]);

  const listArticles =
    activeCategory === 'all' && featuredArticle
      ? filteredArticles.filter((item) => item.id !== featuredArticle.id)
      : filteredArticles;

  return (
    <main className="flex-1 bg-white">
      {/* Compact Editorial Secondary Page Header */}
      <section className="bg-[#F6F8F7] border-b border-[#E3EAE6] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#5C6B62]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={RETAIL_ROUTES.HOME} className="hover:text-[#027A36] transition">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#027A36] font-extrabold">
                ข่าวสารและกิจกรรม
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight">
                ข่าวสารและกิจกรรม
              </h1>
              <p className="mt-1.5 text-sm text-[#4A6254] leading-relaxed">
                อัปเดตข่าวประชาสัมพันธ์ กิจกรรมหน้าร้าน และโครงการเพื่อชุมชนจากเตือนใจพาณิชย์
              </p>
            </div>

            <Link
              href={RETAIL_ROUTES.PROMOTIONS}
              className="inline-flex items-center gap-1.5 self-start md:self-end rounded-lg border border-[#E61E2A]/25 bg-[#FFF1F2] hover:bg-[#FFE4E6] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#C81622] transition shrink-0"
            >
              <IconTag className="w-4 h-4" />
              <span>ดูโปรโมชั่นสินค้าล่าสุด</span>
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="หมวดหมู่ข่าวสาร"
            className="pt-1 flex flex-wrap gap-2"
          >
            {NEWS_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition ${
                    isSelected
                      ? 'bg-[#027A36] text-white'
                      : 'bg-white text-[#294335] border border-[#D4E2DA] hover:border-[#04A148]/50 hover:text-[#027A36]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
        {isLoading ? (
          <div aria-hidden="true" className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-xl border border-[#DCE6E0] bg-[#FAFDFB] p-4 sm:p-6">
              <div className="lg:col-span-5 aspect-[640/380] rounded-lg tj-skeleton" />
              <div className="lg:col-span-7 space-y-3">
                <div className="flex gap-2">
                  <div className="h-5 w-28 rounded tj-skeleton" />
                  <div className="h-5 w-24 rounded tj-skeleton" />
                </div>
                <div className="h-7 w-4/5 rounded-md tj-skeleton" />
                <div className="h-4 w-full rounded-md tj-skeleton" />
                <div className="h-4 w-5/6 rounded-md tj-skeleton" />
                <div className="h-4 w-36 rounded-md tj-skeleton" />
              </div>
            </div>

            <div className="divide-y divide-[#E4ECE7] border-t border-b border-[#E4ECE7]">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                >
                  <div className="md:col-span-3 aspect-[640/380] rounded-lg tj-skeleton" />
                  <div className="md:col-span-9 space-y-2.5">
                    <div className="flex gap-2">
                      <div className="h-5 w-24 rounded tj-skeleton" />
                      <div className="h-5 w-20 rounded tj-skeleton" />
                    </div>
                    <div className="h-5 w-3/4 rounded-md tj-skeleton" />
                    <div className="h-4 w-full rounded-md tj-skeleton" />
                    <div className="h-4 w-2/3 rounded-md tj-skeleton" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Featured Story */}
            {activeCategory === 'all' && featuredArticle && (
              <section aria-labelledby="featured-news-heading">
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-xl border border-[#DCE6E0] bg-[#FAFDFB] p-4 sm:p-6">
                  <div className="lg:col-span-5 overflow-hidden rounded-lg border border-[#D6E6DC] bg-white">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      width={640}
                      height={380}
                      className="block w-full aspect-[640/380] object-cover"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded bg-[#027A36] px-2.5 py-0.5 font-bold text-white">
                        {featuredArticle.categoryLabel}
                      </span>
                      <time
                        dateTime={featuredArticle.publishedAt}
                        className="inline-flex items-center gap-1 font-semibold text-[#4A6254]"
                      >
                        <IconCalendar className="w-3.5 h-3.5 text-[#04A148]" />
                        <span>{featuredArticle.publishedLabel}</span>
                      </time>
                      <span className="text-gray-300">·</span>
                      <span className="text-[#4A6254]">{featuredArticle.readTimeLabel}</span>
                    </div>

                    <h2
                      id="featured-news-heading"
                      className="text-xl sm:text-2xl font-extrabold text-[#0C2918] leading-snug"
                    >
                      {featuredArticle.title}
                    </h2>

                    <p className="text-sm text-[#4A6254] leading-relaxed">
                      {featuredArticle.summary}
                    </p>

                    <Link
                      href={RETAIL_ROUTES.BRANCHES}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#027A36] hover:text-[#025625] pt-1"
                    >
                      <span>ค้นหาสาขาที่ให้บริการ</span>
                      <IconChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              </section>
            )}

            {/* News List */}
            <section aria-label="รายการข่าวสารทั้งหมด">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0C2918]">
                  {activeCategory === 'all'
                    ? 'ข่าวสารและกิจกรรมอื่น ๆ'
                    : NEWS_TABS.find((t) => t.id === activeCategory)?.label}
                </h2>
                <span className="text-xs font-bold text-[#4A6254]">
                  {listArticles.length} รายการ
                </span>
              </div>

              {listArticles.length === 0 && !(activeCategory === 'all' && featuredArticle) ? (
                <div className="rounded-2xl border border-dashed border-[#CBE0D3] bg-[#F8FCF9] py-12 px-6 text-center">
                  <p className="text-sm font-extrabold text-[#1E3B2B]">
                    ยังไม่มีข่าวสารและกิจกรรมในหมวดหมู่นี้
                  </p>
                  <p className="mt-1 text-xs text-[#5A7264]">
                    ข่าวประชาสัมพันธ์และกิจกรรมใหม่จะแสดงที่นี่เมื่อมีการเผยแพร่จากระบบหลังบ้าน
                  </p>
                </div>
              ) : listArticles.length > 0 ? (
                <div className="divide-y divide-[#E4ECE7] border-t border-b border-[#E4ECE7]">
                  {listArticles.map((article) => (
                    <article
                      key={article.id}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                    >
                      <div className="md:col-span-3 overflow-hidden rounded-lg border border-[#DCE6E0] bg-[#F3F9F5]">
                        <img
                          src={article.image}
                          alt={article.imageAlt}
                          width={640}
                          height={380}
                          loading="lazy"
                          className="block w-full aspect-[640/380] object-cover"
                        />
                      </div>

                      <div className="md:col-span-9 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded bg-[#E9F7EF] px-2.5 py-0.5 font-extrabold text-[#027A36]">
                            {article.categoryLabel}
                          </span>
                          <time
                            dateTime={article.publishedAt}
                            className="inline-flex items-center gap-1 font-semibold text-[#4A6254]"
                          >
                            <IconCalendar className="w-3.5 h-3.5 text-[#04A148]" />
                            <span>{article.publishedLabel}</span>
                          </time>
                          <span className="text-gray-300">·</span>
                          <span className="text-[#4A6254]">{article.readTimeLabel}</span>
                        </div>

                        <h3 className="text-base sm:text-lg font-extrabold text-[#0C2918] leading-snug">
                          {article.title}
                        </h3>

                        <p className="text-sm text-[#4A6254] leading-relaxed max-w-3xl">
                          {article.summary}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : null}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
