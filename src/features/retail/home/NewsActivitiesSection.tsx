/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import SectionHeader from '@/components/retail/SectionHeader';
import { IconCalendar, IconChevronRight } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { RetailNewsArticle } from '@/types/retail';

interface NewsActivitiesSectionProps {
  articles: RetailNewsArticle[];
}

export default function NewsActivitiesSection({
  articles,
}: NewsActivitiesSectionProps) {
  const [featuredArticle, ...otherArticles] = articles;

  if (!featuredArticle) return null;

  return (
    <section
      aria-labelledby="home-news-heading"
      className="bg-[#F3F9F5] border-y border-[#E1ECE5] py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="home-news-heading">
          <SectionHeader
            eyebrow="ข่าวสารและกิจกรรม"
            title="เรื่องราวและความเคลื่อนไหวคู่ชุมชน"
            subtitle="ติดตามข่าวประชาสัมพันธ์ กิจกรรมหน้าร้าน และโครงการเพื่อชุมชนจากเตือนใจพาณิชย์"
            actionLabel="ดูข่าวทั้งหมด"
            actionHref={RETAIL_ROUTES.NEWS}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Featured Editorial Story */}
          <article className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-3xl border border-[#D4E6DB] bg-white shadow-xs">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt}
                width={640}
                height={380}
                loading="lazy"
                className="block w-full aspect-[640/380] object-cover"
              />
            </div>

            <div className="space-y-2.5 pt-1">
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
                <span className="text-[#4A6254] font-medium">
                  {featuredArticle.readTimeLabel}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C2918] leading-snug">
                {featuredArticle.title}
              </h3>

              <p className="text-sm text-[#4A6254] leading-relaxed">
                {featuredArticle.summary}
              </p>

              <Link
                href={RETAIL_ROUTES.NEWS}
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-extrabold text-[#027A36] hover:text-[#025625] transition"
              >
                <span>อ่านเพิ่มเติม</span>
                <IconChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          {/* Right: Clean Editorial Newsroom List (Divided by Hairlines, Not Boxy Cards) */}
          <div className="lg:col-span-6 divide-y divide-[#D7E6DD] border-t border-b border-[#D7E6DD]">
            {otherArticles.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="py-5 flex flex-col sm:flex-row gap-4 items-start"
              >
                <div className="w-full sm:w-40 shrink-0 overflow-hidden rounded-2xl border border-[#D4E6DB] bg-white">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    width={320}
                    height={190}
                    loading="lazy"
                    className="block w-full aspect-[640/380] object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-extrabold text-[#027A36]">
                      {article.categoryLabel}
                    </span>
                    <span className="text-gray-400">·</span>
                    <time
                      dateTime={article.publishedAt}
                      className="font-medium text-[#4A6254]"
                    >
                      {article.publishedLabel}
                    </time>
                  </div>

                  <h3 className="text-base font-extrabold text-[#0C2918] leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4A6254] leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>

                  <Link
                    href={RETAIL_ROUTES.NEWS}
                    className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#027A36] hover:text-[#025625] transition"
                  >
                    <span>อ่านเพิ่มเติม</span>
                    <IconChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
