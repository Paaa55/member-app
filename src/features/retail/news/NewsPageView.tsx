/* eslint-disable @next/next/no-img-element */
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { NewsCategory, RetailNewsArticle } from '@/types/retail';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconCalendar, IconChevronRight } from '@/components/ui/Icons';

interface NewsPageViewProps {
  articles: RetailNewsArticle[];
}

const NEWS_TABS: { id: NewsCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'announcement', label: 'ข่าวประชาสัมพันธ์' },
  { id: 'activity', label: 'กิจกรรมหน้าร้าน' },
  { id: 'community', label: 'เพื่อชุมชน' },
];

export default function NewsPageView({ articles }: NewsPageViewProps) {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('all');

  const featuredArticle = useMemo(
    () => articles.find((item) => item.featured) ?? articles[0] ?? null,
    [articles],
  );

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') {
      return articles;
    }
    return articles.filter((item) => item.category === activeCategory);
  }, [articles, activeCategory]);

  const listArticles =
    activeCategory === 'all' && featuredArticle
      ? filteredArticles.filter((item) => item.id !== featuredArticle.id)
      : filteredArticles;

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
                ข่าวสารและกิจกรรม
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0C2918] tracking-tight">
              ข่าวสารและกิจกรรม
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#4A6254] leading-relaxed">
              ติดตามข่าวประชาสัมพันธ์ กิจกรรมหน้าร้าน และโครงการเพื่อชุมชนของบริษัท
              เตือนใจพาณิชย์กรุ๊ป จำกัด
            </p>
          </div>

          <div
            role="tablist"
            aria-label="หมวดหมู่ข่าวสาร"
            className="pt-2 flex flex-wrap gap-2"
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
        {/* Featured Story */}
        {activeCategory === 'all' && featuredArticle && (
          <section aria-labelledby="featured-news-heading">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#027A36] mb-4">
              ข่าวเด่นล่าสุด
            </p>
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[#DCEAE1] bg-[#FAFDFB] p-5 sm:p-7">
              <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#D6E6DC] bg-white">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  width={640}
                  height={380}
                  className="block w-full aspect-[640/380] object-cover"
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-[#027A36] px-3 py-1 font-bold text-white">
                    {featuredArticle.categoryLabel}
                  </span>
                  <time
                    dateTime={featuredArticle.publishedAt}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#4A6254]"
                  >
                    <IconCalendar className="w-3.5 h-3.5 text-[#04A148]" />
                    <span>{featuredArticle.publishedLabel}</span>
                  </time>
                  <span className="text-gray-400">·</span>
                  <span className="text-[#4A6254]">{featuredArticle.readTimeLabel}</span>
                </div>

                <h2
                  id="featured-news-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] leading-snug"
                >
                  {featuredArticle.title}
                </h2>

                <p className="text-sm sm:text-base text-[#4A6254] leading-relaxed">
                  {featuredArticle.summary}
                </p>

                <div className="pt-2">
                  <Link
                    href={RETAIL_ROUTES.BRANCHES}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#027A36] hover:text-[#025625] transition"
                  >
                    <span>ตรวจสอบสาขาที่ให้บริการ</span>
                    <IconChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Editorial News List */}
        <section aria-label="รายการข่าวสารทั้งหมด">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C2918]">
              {activeCategory === 'all'
                ? 'ข่าวสารและกิจกรรมอื่น ๆ'
                : NEWS_TABS.find((t) => t.id === activeCategory)?.label}
            </h2>
            <span className="text-xs font-bold text-[#4A6254]">
              {listArticles.length} บทความ
            </span>
          </div>

          <div className="divide-y divide-[#E1ECE5] border-t border-b border-[#E1ECE5]">
            {listArticles.map((article) => (
              <article
                key={article.id}
                className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-4 lg:col-span-3 overflow-hidden rounded-2xl border border-[#D8E7DE] bg-[#F3F9F5]">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    width={640}
                    height={380}
                    loading="lazy"
                    className="block w-full aspect-[640/380] object-cover"
                  />
                </div>

                <div className="md:col-span-8 lg:col-span-9 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[#E9F7EF] px-3 py-0.5 font-extrabold text-[#027A36]">
                      {article.categoryLabel}
                    </span>
                    <time
                      dateTime={article.publishedAt}
                      className="inline-flex items-center gap-1 font-semibold text-[#4A6254]"
                    >
                      <IconCalendar className="w-3.5 h-3.5 text-[#04A148]" />
                      <span>{article.publishedLabel}</span>
                    </time>
                    <span className="text-gray-400">·</span>
                    <span className="text-[#4A6254]">{article.readTimeLabel}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0C2918] leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#4A6254] leading-relaxed max-w-3xl">
                    {article.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
