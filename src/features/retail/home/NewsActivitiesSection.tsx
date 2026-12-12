/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { IconCalendar, IconChevronRight } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { RetailNewsArticle } from '@/types/retail';

interface NewsActivitiesSectionProps {
  articles: RetailNewsArticle[];
}

/**
 * Compact secondary News & Activities band placed below shopping & campaign sections.
 */
export default function NewsActivitiesSection({
  articles,
}: NewsActivitiesSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="home-news-heading"
      className="bg-[#F6F8F7] border-b border-[#E3EAE6] py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#027A36]">
              ข่าวสารและกิจกรรม
            </p>
            <h2
              id="home-news-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0C2918] tracking-tight mt-0.5"
            >
              อัปเดตล่าสุดจากเตือนใจพาณิชย์
            </h2>
          </div>

          <Link
            href={RETAIL_ROUTES.NEWS}
            className="inline-flex items-center gap-1 self-start sm:self-end text-sm font-bold text-[#027A36] hover:text-[#025625] transition"
          >
            <span>ดูข่าวสารทั้งหมด</span>
            <IconChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {articles.slice(0, 4).map((article) => (
            <article
              key={article.id}
              className="group flex flex-col bg-white rounded-xl border border-[#E1E9E4] overflow-hidden hover:border-[#04A148]/45 transition"
            >
              <div className="bg-[#EFF6F2] overflow-hidden border-b border-[#EDF2EF]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  width={640}
                  height={380}
                  loading="lazy"
                  className="block w-full aspect-[640/380] object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="flex-1 p-4 flex flex-col justify-between gap-2.5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-extrabold text-[#027A36]">
                      {article.categoryLabel}
                    </span>
                    <span className="text-gray-300">·</span>
                    <time
                      dateTime={article.publishedAt}
                      className="inline-flex items-center gap-1 text-gray-500 font-medium"
                    >
                      <IconCalendar className="w-3 h-3" />
                      <span>{article.publishedLabel}</span>
                    </time>
                  </div>

                  <h3 className="text-sm font-extrabold text-[#0C2918] leading-snug line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#4A6254] leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>
                </div>

                <Link
                  href={RETAIL_ROUTES.NEWS}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#027A36] hover:text-[#025625] pt-1"
                >
                  <span>อ่านเพิ่มเติม</span>
                  <IconChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
