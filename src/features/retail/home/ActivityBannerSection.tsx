/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ActivityBannerSlide } from '@/data/retail/homeShowcase';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { IconArrowLeft, IconChevronRight } from '@/components/ui/Icons';
import RevealOnScroll from '@/components/retail/RevealOnScroll';
import { useRetailHomeCms } from '@/features/retail/home/RetailHomeCmsProvider';
import { mapActivitySlideBlocks } from '@/services/cmsApi';

interface ActivityBannerSectionProps {
  slides: ActivityBannerSlide[];
}

export default function ActivityBannerSection({ slides }: ActivityBannerSectionProps) {
  const { blocks, isLoading } = useRetailHomeCms();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const activeSlides = useMemo(() => {
    const live = mapActivitySlideBlocks(blocks);
    return live.length > 0 ? live : slides;
  }, [blocks, slides]);

  const total = activeSlides.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const isPaused = isHoverPaused || isUserPaused;

  useEffect(() => {
    if (isLoading || total <= 1 || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isLoading, total, isPaused]);

  if (!isLoading && total === 0) return null;

  const currentSlide = activeSlides[safeIndex] ?? activeSlides[0];

  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocus={() => setIsHoverPaused(true)}
      onBlur={() => setIsHoverPaused(false)}
      className="bg-white py-10 sm:py-13 scroll-mt-24"
    >
      <RevealOnScroll direction="scale" className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Elevated Heading Row + Slide Controls */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-5 border-b border-[#E5EFE9]">
          <div className="space-y-1">
            <span className="inline-flex items-center rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#027A36]">
              TUENJAI COMMUNITY
            </span>
            <h2
              id="activities-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0C2918] tracking-tight"
            >
              เรื่องราวและโครงการ <span className="text-[#027A36]">เพื่อชุมชนภาคใต้</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isLoading && total > 1 && (
              <span className="rounded-full bg-[#F2F7F4] px-2.5 py-1 text-[11px] font-extrabold text-[#476053] tabular-nums">
                {safeIndex + 1} / {total}
              </span>
            )}
            <Link
              href={RETAIL_ROUTES.NEWS}
              className="inline-flex items-center gap-1 rounded-full border border-[#CBE4D5] bg-[#F5FBF7] hover:bg-[#027A36] hover:text-white hover:border-[#027A36] px-4 py-1.5 text-xs font-bold text-[#027A36] transition"
            >
              <span>ดูกิจกรรมทั้งหมด</span>
              <IconChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Animated Multi-Slide Activity Carousel inside aligned max-w-6xl frame */}
        {isLoading ? (
          <div aria-hidden="true">
            <div className="w-full aspect-[16/7] sm:aspect-[1440/360] max-h-[380px] rounded-3xl border border-[#DCEAE1] tj-skeleton" />
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div className="h-4 w-2/3 sm:w-80 rounded-md tj-skeleton" />
              <div className="h-4 w-24 rounded-full tj-skeleton" />
            </div>
          </div>
        ) : (
          <>
            <div className="relative overflow-hidden rounded-3xl border border-[#DCEAE1] bg-[#052E18] shadow-[0_12px_32px_rgba(4,46,24,0.14)]">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
                style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
              >
                {activeSlides.map((slide, idx) => {
                  const isMiniApp = slide.href === MINIAPP_ROUTES.ENTRY;
                  const isCurrent = idx === safeIndex;
                  const slideImg = (
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={1440}
                      height={360}
                      loading="lazy"
                      className={`block w-full aspect-[16/7] sm:aspect-[1440/360] max-h-[380px] object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                        isCurrent ? 'scale-100' : 'scale-[1.03]'
                      }`}
                    />
                  );

                  return (
                    <div
                      key={slide.id}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${idx + 1} จาก ${total}: ${slide.title}`}
                      aria-hidden={!isCurrent}
                      className="w-full shrink-0"
                    >
                      {isMiniApp ? (
                        <a
                          href={slide.href}
                          aria-label={slide.title}
                          tabIndex={isCurrent ? 0 : -1}
                          className="block"
                        >
                          {slideImg}
                        </a>
                      ) : (
                        <Link
                          href={slide.href}
                          aria-label={slide.title}
                          tabIndex={isCurrent ? 0 : -1}
                          className="block"
                        >
                          {slideImg}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Prev / Next Arrows */}
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="กิจกรรมก่อนหน้า"
                    className="flex absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-black/40 hover:bg-black/65 active:scale-95 text-white backdrop-blur-xs shadow-md transition"
                  >
                    <IconArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                    aria-label="กิจกรรมถัดไป"
                    className="flex absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-black/40 hover:bg-black/65 active:scale-95 text-white backdrop-blur-xs shadow-md transition"
                  >
                    <IconChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption + Animated Dots + Pause/Play Control */}
            <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-bold text-[#1A3525] truncate">
                {currentSlide?.title}
              </p>

              {total > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <div role="tablist" aria-label="เลือกสไลด์กิจกรรม" className="flex items-center gap-1.5">
                    {activeSlides.map((slide, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`กิจกรรมที่ ${idx + 1}: ${slide.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-7 bg-[#04A148]'
                              : 'w-2 bg-[#CBD8D0] hover:bg-[#82C39C]'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsUserPaused((prev) => !prev)}
                    aria-label={isUserPaused ? 'เล่นสไลด์กิจกรรมต่อ' : 'หยุดสไลด์กิจกรรมชั่วคราว'}
                    className="ml-1 rounded-full border border-[#D4E2DA] bg-[#F7FAF8] hover:bg-[#E9F7EF] px-2.5 py-0.5 text-[11px] font-bold text-[#2D4738] transition"
                  >
                    {isUserPaused ? 'เล่นต่อ' : 'หยุดเลื่อน'}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </RevealOnScroll>
    </section>
  );
}
