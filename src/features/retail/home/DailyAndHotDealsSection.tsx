/* eslint-disable @next/next/no-img-element */
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';
import RevealOnScroll from '@/components/retail/RevealOnScroll';
import { useRetailHomeCms } from '@/features/retail/home/RetailHomeCmsProvider';
import { resolveCmsLink } from '@/services/cmsApi';

export default function DailyAndHotDealsSection() {
  const { blocks, isLoading } = useRetailHomeCms();

  const { daily, hotDrop } = useMemo(() => {
    const dailyBlock = blocks.find((b) => b.section === 'DAILY_DEALS' && b.imageUrl);
    const hotDropBlock = blocks.find((b) => b.section === 'HOT_DROP' && b.imageUrl);

    return {
      daily: dailyBlock?.imageUrl
        ? {
            title: dailyBlock.title,
            subtitle: dailyBlock.subtitle?.trim() || '',
            image: dailyBlock.imageUrl,
            imageAlt: dailyBlock.title,
            href: resolveCmsLink(dailyBlock.linkUrl, RETAIL_ROUTES.PROMOTIONS),
          }
        : null,
      hotDrop: hotDropBlock?.imageUrl
        ? {
            title: hotDropBlock.title,
            subtitle: hotDropBlock.subtitle?.trim() || '',
            image: hotDropBlock.imageUrl,
            imageAlt: hotDropBlock.title,
            href: resolveCmsLink(hotDropBlock.linkUrl, RETAIL_ROUTES.PROMOTIONS),
          }
        : null,
    };
  }, [blocks]);

  if (!isLoading && !daily && !hotDrop) return null;

  return (
    <section
      id="hot-promotions"
      aria-label="ช้อปประหยัดคู่บ้านทุกวัน และ ดีลหั่นราคาประจำสัปดาห์"
      className="bg-[#FAFDFB] py-10 sm:py-13 border-y border-[#E6EFE9] scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className={`grid grid-cols-1 gap-6 sm:gap-7 ${
            isLoading || (daily && hotDrop) ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-3xl mx-auto'
          }`}
        >
          {/* Left Panel: ช้อปประหยัดคู่บ้านทุกวัน */}
          {(isLoading || daily) && (
            <RevealOnScroll direction="left">
              <div className="h-full rounded-3xl border border-[#DCECE2] bg-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(4,161,72,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(4,161,72,0.12)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-[#EAF3EE]">
                  <div className="space-y-0.5">
                    <span className="inline-block rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#027A36]">
                      EVERYDAY VALUE
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#027A36] tracking-tight">
                      ช้อปประหยัด คู่บ้านทุกวัน
                    </h2>
                  </div>
                  <Link
                    href={RETAIL_ROUTES.PROMOTIONS}
                    className="group inline-flex items-center gap-0.5 rounded-full bg-[#F3FAF5] hover:bg-[#027A36] hover:text-white px-3 py-1 text-xs font-bold text-[#027A36] transition shrink-0"
                  >
                    <span>ดูทั้งหมด</span>
                    <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {isLoading || !daily ? (
                  <div aria-hidden="true" className="space-y-3">
                    <div className="w-full aspect-[640/300] rounded-2xl border border-[#EAEFEE] tj-skeleton" />
                    <div className="space-y-1.5">
                      <div className="h-5 w-4/5 rounded-md tj-skeleton" />
                      <div className="h-3.5 w-3/5 rounded-md tj-skeleton" />
                    </div>
                  </div>
                ) : (
                  <Link href={daily.href} className="group block space-y-3">
                    <div className="overflow-hidden rounded-2xl border border-[#EAEFEE] shadow-[0_4px_16px_rgba(12,41,24,0.06)]">
                      <img
                        src={daily.image}
                        alt={daily.imageAlt}
                        width={640}
                        height={300}
                        loading="lazy"
                        className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0C2918] group-hover:text-[#027A36] transition">
                        {daily.title}
                      </h3>
                      {daily.subtitle && <p className="text-xs text-[#617569]">{daily.subtitle}</p>}
                    </div>
                  </Link>
                )}
              </div>
            </RevealOnScroll>
          )}

          {/* Right Panel: ดีลหั่นราคาประจำสัปดาห์ */}
          {(isLoading || hotDrop) && (
            <RevealOnScroll direction="right" delayMs={120}>
              <div className="h-full rounded-3xl border border-[#F5D8DC] bg-gradient-to-b from-[#FFF8F8] to-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(230,30,42,0.07)] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(230,30,42,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-[#F7E2E4]">
                  <div className="space-y-0.5">
                    <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold text-[#C81622]">
                      WEEKLY SHOCK PRICE
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#E61E2A] tracking-tight">
                      ดีลหั่นราคา ประจำสัปดาห์
                    </h2>
                  </div>
                  <Link
                    href={RETAIL_ROUTES.PROMOTIONS}
                    className="group inline-flex items-center gap-0.5 rounded-full bg-[#FFF1F2] hover:bg-[#E61E2A] hover:text-white px-3 py-1 text-xs font-bold text-[#E61E2A] transition shrink-0"
                  >
                    <span>ดูทั้งหมด</span>
                    <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {isLoading || !hotDrop ? (
                  <div aria-hidden="true" className="space-y-3">
                    <div className="w-full aspect-[640/300] rounded-2xl border border-[#F3DCDE] tj-skeleton" />
                    <div className="space-y-1.5">
                      <div className="h-5 w-4/5 rounded-md tj-skeleton" />
                      <div className="h-3.5 w-3/5 rounded-md tj-skeleton" />
                    </div>
                  </div>
                ) : (
                  <Link href={hotDrop.href} className="group block space-y-3">
                    <div className="overflow-hidden rounded-2xl border border-[#F3DCDE] shadow-[0_4px_16px_rgba(230,30,42,0.08)]">
                      <img
                        src={hotDrop.image}
                        alt={hotDrop.imageAlt}
                        width={640}
                        height={300}
                        loading="lazy"
                        className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0C2918] group-hover:text-[#E61E2A] transition">
                        {hotDrop.title}
                      </h3>
                      {hotDrop.subtitle && <p className="text-xs text-[#617569]">{hotDrop.subtitle}</p>}
                    </div>
                  </Link>
                )}
              </div>
            </RevealOnScroll>
          )}
        </div>
      </div>
    </section>
  );
}
