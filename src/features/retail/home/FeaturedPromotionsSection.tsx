/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import SectionHeader from '@/components/retail/SectionHeader';
import { IconCalendar, IconCheck, IconChevronRight } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { RetailPromotion } from '@/types/retail';

interface FeaturedPromotionsSectionProps {
  promotions: RetailPromotion[];
}

export default function FeaturedPromotionsSection({
  promotions,
}: FeaturedPromotionsSectionProps) {
  const [leadPromo, ...secondaryPromos] = promotions;

  if (!leadPromo) return null;

  return (
    <section
      aria-labelledby="home-promotions-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="home-promotions-heading">
          <SectionHeader
            eyebrow="โปรโมชั่นแนะนำ"
            title="คุ้มค่าทุกวัน ที่เตือนใจพาณิชย์"
            subtitle="รวมแคมเปญส่วนลด สินค้าประหยัดประจำเดือน และสิทธิพิเศษสำหรับสมาชิก TJ Member"
            actionLabel="ดูโปรโมชั่นทั้งหมด"
            actionHref={RETAIL_ROUTES.PROMOTIONS}
          />
        </div>

        {/* Asymmetric Editorial Showcase (1 Lead Feature + 2 Supporting Horizontal Rows) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Lead Featured Promotion */}
          <article className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE1] bg-[#FAFDFB]">
            <div className="relative overflow-hidden bg-[#E9F7EF]">
              <img
                src={leadPromo.image}
                alt={leadPromo.imageAlt}
                width={640}
                height={340}
                loading="lazy"
                className="block w-full aspect-[640/340] object-cover"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between p-6 sm:p-7 space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#FFF1F2] border border-[#E61E2A]/20 px-3 py-1 text-xs font-extrabold text-[#C81622]">
                    {leadPromo.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36]">
                    <IconCalendar className="w-3.5 h-3.5" />
                    <span>{leadPromo.periodLabel}</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C2918] leading-snug">
                  {leadPromo.title}
                </h3>

                <p className="text-sm text-[#4A6254] leading-relaxed">
                  {leadPromo.summary}
                </p>

                <ul className="pt-1 space-y-1.5">
                  {leadPromo.highlights.slice(0, 2).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#1E3B2B]"
                    >
                      <IconCheck className="w-4 h-4 text-[#04A148] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  href={RETAIL_ROUTES.PROMOTIONS}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#027A36] hover:text-[#025625] transition"
                >
                  <span>ดูรายละเอียดโปรโมชั่น</span>
                  <IconChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Supporting Promotions Stack */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#E4EFE8] border-y lg:border lg:rounded-3xl lg:border-[#DCEAE1] lg:bg-white lg:px-6">
            {secondaryPromos.slice(0, 3).map((promo) => (
              <article
                key={promo.id}
                className="py-5 first:pt-5 last:pb-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 items-start"
              >
                <div className="w-full sm:w-44 lg:w-full xl:w-40 shrink-0 overflow-hidden rounded-2xl border border-[#DCEAE1] bg-[#E9F7EF]">
                  <img
                    src={promo.image}
                    alt={promo.imageAlt}
                    width={320}
                    height={170}
                    loading="lazy"
                    className="block w-full aspect-[640/340] object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#027A36]">
                      {promo.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">
                      {promo.periodLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-[#0C2918] leading-snug line-clamp-2">
                    {promo.title}
                  </h3>

                  <p className="text-xs text-[#4A6254] leading-relaxed line-clamp-2">
                    {promo.summary}
                  </p>

                  <Link
                    href={RETAIL_ROUTES.PROMOTIONS}
                    className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#027A36] hover:text-[#025625] transition"
                  >
                    <span>ดูรายละเอียด</span>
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
