/* eslint-disable @next/next/no-img-element */
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';
import RevealOnScroll from '@/components/retail/RevealOnScroll';
import { useRetailHomeCms } from '@/features/retail/home/RetailHomeCmsProvider';
import { extractWeeklyCampaignBlocks } from '@/services/cmsApi';

export default function SpecialForYouSection() {
  const { blocks, isLoading } = useRetailHomeCms();
  const { leftPoster, rightTopBanner, rightMiniDeals } = useMemo(
    () => extractWeeklyCampaignBlocks(blocks),
    [blocks],
  );

  const hasAnyContent = Boolean(leftPoster || rightTopBanner || rightMiniDeals.length > 0);
  if (!isLoading && !hasAnyContent) return null;

  const hasRightColumn = Boolean(rightTopBanner || rightMiniDeals.length > 0);
  const leftIsMiniApp = leftPoster?.href === MINIAPP_ROUTES.ENTRY;

  return (
    <section
      aria-labelledby="special-for-you-heading"
      className="bg-gradient-to-b from-[#F4FAF6] via-[#F9FCF9] to-white py-10 sm:py-13 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Elevated Section Heading Row */}
        <RevealOnScroll direction="up">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-[#E1EDE6]">
            <div className="space-y-1">
              <span className="inline-flex items-center rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#C81622]">
                TUENJAI PICKS
              </span>
              <h2
                id="special-for-you-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#0C2918] tracking-tight"
              >
                แคมเปญเด่น <span className="text-[#027A36]">ประจำสัปดาห์</span>
              </h2>
            </div>
            <Link
              href={RETAIL_ROUTES.PROMOTIONS}
              className="tj-sheen group inline-flex items-center gap-1 rounded-full border border-[#CBE4D5] bg-white hover:bg-[#027A36] hover:text-white hover:border-[#027A36] px-4 py-1.5 text-xs font-bold text-[#027A36] transition shrink-0"
            >
              <span>ดูโปรโมชั่นทั้งหมด</span>
              <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Asymmetric Bento Grid */}
        {isLoading ? (
          <div aria-hidden="true" className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            <div className="md:col-span-5">
              <div className="w-full h-full aspect-[9/10] rounded-2xl border border-[#EAEFEE] tj-skeleton" />
            </div>
            <div className="md:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
              <div className="w-full aspect-[2/1] rounded-2xl border border-[#EAEFEE] tj-skeleton" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[0, 1].map((idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#E7EFEA] bg-white p-3"
                  >
                    <div className="h-24 w-24 shrink-0 rounded-xl tj-skeleton" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-4 w-5/6 rounded-md tj-skeleton" />
                      <div className="h-3.5 w-full rounded-md tj-skeleton" />
                      <div className="h-3.5 w-2/3 rounded-md tj-skeleton" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {leftPoster && (
              <RevealOnScroll
                direction="left"
                className={hasRightColumn ? 'md:col-span-5 flex flex-col' : 'md:col-span-6 md:col-start-4 flex flex-col'}
              >
                {leftIsMiniApp ? (
                  <a
                    href={leftPoster.href}
                    className="group block flex-1 overflow-hidden rounded-2xl border border-[#EAEFEE] shadow-[0_4px_18px_rgba(12,41,24,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(12,41,24,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <img
                      src={leftPoster.image}
                      alt={leftPoster.imageAlt}
                      width={540}
                      height={600}
                      className="block h-full w-full aspect-[9/10] object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </a>
                ) : (
                  <Link
                    href={leftPoster.href}
                    className="group block flex-1 overflow-hidden rounded-2xl border border-[#EAEFEE] shadow-[0_4px_18px_rgba(12,41,24,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(12,41,24,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <img
                      src={leftPoster.image}
                      alt={leftPoster.imageAlt}
                      width={540}
                      height={600}
                      className="block h-full w-full aspect-[9/10] object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </Link>
                )}
              </RevealOnScroll>
            )}

            {hasRightColumn && (
              <RevealOnScroll
                direction="right"
                delayMs={100}
                className={
                  leftPoster
                    ? 'md:col-span-7 flex flex-col justify-between gap-4 sm:gap-5'
                    : 'md:col-span-12 flex flex-col justify-between gap-4 sm:gap-5'
                }
              >
                {rightTopBanner && (
                  <Link
                    href={rightTopBanner.href}
                    className="group block overflow-hidden rounded-2xl border border-[#EAEFEE] shadow-[0_4px_18px_rgba(12,41,24,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(12,41,24,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <img
                      src={rightTopBanner.image}
                      alt={rightTopBanner.imageAlt}
                      width={680}
                      height={340}
                      className="block w-full aspect-[2/1] object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </Link>
                )}

                {rightMiniDeals.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {rightMiniDeals.map((deal) => (
                      <Link
                        key={deal.id}
                        href={deal.href}
                        className="group flex items-center gap-3.5 rounded-2xl border border-[#E7EFEA] bg-white p-3 hover:border-[#04A148]/50 hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(4,161,72,0.12)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F6F7F6] border border-[#ECEFED]">
                          <img
                            src={deal.image}
                            alt={deal.imageAlt}
                            width={160}
                            height={160}
                            loading="lazy"
                            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          />
                          <span className="absolute top-1.5 left-1.5 rounded bg-[#E61E2A] px-1.5 py-0.5 text-[10px] font-black text-white shadow-xs">
                            {deal.priceNote}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <h3 className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-snug line-clamp-2 transition-colors">
                            {deal.title}
                          </h3>
                          <p className="text-xs text-[#556B5E] leading-relaxed line-clamp-2">
                            {deal.subtitle}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </RevealOnScroll>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
