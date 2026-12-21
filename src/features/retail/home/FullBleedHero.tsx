/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HomeBannerSlide } from '@/data/retail/homeShowcase';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { IconArrowLeft, IconChevronRight } from '@/components/ui/Icons';
import {
  fetchPublicBanners,
  mapCmsBannerToHeroSlide,
  type LiveHeroSlide,
} from '@/services/cmsApi';
import { getApiBaseUrl } from '@/services/apiClient';

interface FullBleedHeroProps {
  slides: HomeBannerSlide[];
}

export default function FullBleedHero({ slides }: FullBleedHeroProps) {
  const [liveSlides, setLiveSlides] = useState<LiveHeroSlide[]>(slides);
  const [isLoadingCms, setIsLoadingCms] = useState<boolean>(() => Boolean(getApiBaseUrl()));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  useEffect(() => {
    if (!getApiBaseUrl()) return;
    const controller = new AbortController();
    void fetchPublicBanners('RETAIL', 'HERO', controller.signal)
      .then((banners) => {
        if (!controller.signal.aborted && banners.length > 0) {
          setLiveSlides(banners.map(mapCmsBannerToHeroSlide));
          setActiveIndex(0);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCms(false);
        }
      });
    return () => controller.abort();
  }, []);

  const total = liveSlides.length;
  const isPaused = isHoverPaused || isUserPaused;

  useEffect(() => {
    if (isLoadingCms || total <= 1 || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isLoadingCms, total, isPaused]);

  if (isLoadingCms) {
    return (
      <section
        aria-label="กำลังโหลดแบนเนอร์แคมเปญหลัก"
        aria-busy="true"
        className="relative w-full bg-white overflow-hidden"
      >
        <h1 className="sr-only">
          เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน โปรโมชั่น สินค้าแนะนำ กิจกรรม และสมาชิก TJ Member
        </h1>
        <div className="w-full bg-[#EAF4EE]">
          <div className="max-w-[1600px] mx-auto relative overflow-hidden">
            <div className="block w-full aspect-[1440/420] max-h-[440px] tj-skeleton" />
          </div>
        </div>
        {slides.length > 1 && (
          <div className="flex items-center justify-center gap-2 py-2.5 bg-white sm:hidden">
            <span className="h-2 w-7 rounded-full tj-skeleton" />
            <span className="h-2 w-2 rounded-full tj-skeleton" />
            <span className="ml-1 h-4 w-9 rounded-full tj-skeleton" />
          </div>
        )}
      </section>
    );
  }

  if (total === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="แบนเนอร์แคมเปญหลัก เตือนใจพาณิชย์"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocus={() => setIsHoverPaused(true)}
      onBlur={() => setIsHoverPaused(false)}
      className="relative w-full bg-white overflow-hidden"
    >
      <h1 className="sr-only">
        เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน โปรโมชั่น สินค้าแนะนำ กิจกรรม และสมาชิก TJ Member
      </h1>

      <div className="w-full bg-[#04A148]">
        <div className="max-w-[1600px] mx-auto relative overflow-hidden">
          {/* Smooth GPU-Composited Horizontal Sliding Track */}
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {liveSlides.map((slide, idx) => {
              const isMiniApp = slide.href === MINIAPP_ROUTES.ENTRY;
              const isCurrent = idx === activeIndex;
              const bannerImg = slide.mobileImage ? (
                <picture>
                  <source media="(max-width: 639px)" srcSet={slide.mobileImage} />
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    width={1440}
                    height={420}
                    className={`block w-full aspect-[1440/420] max-h-[440px] object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                      isCurrent ? 'scale-100' : 'scale-[1.03]'
                    }`}
                  />
                </picture>
              ) : (
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  width={1440}
                  height={420}
                  className={`block w-full aspect-[1440/420] max-h-[440px] object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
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
                      {bannerImg}
                    </a>
                  ) : (
                    <Link
                      href={slide.href}
                      aria-label={slide.title}
                      tabIndex={isCurrent ? 0 : -1}
                      className="block"
                    >
                      {bannerImg}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                aria-label="แบนเนอร์ก่อนหน้า"
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/35 hover:bg-black/60 active:scale-95 text-white backdrop-blur-xs shadow-md transition"
              >
                <IconArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                aria-label="แบนเนอร์ถัดไป"
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/35 hover:bg-black/60 active:scale-95 text-white backdrop-blur-xs shadow-md transition"
              >
                <IconChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-2 py-2.5 bg-white sm:bg-black/35 sm:px-3.5 sm:py-1.5 sm:rounded-full sm:backdrop-blur-xs sm:absolute sm:bottom-3 sm:left-1/2 sm:-translate-x-1/2">
          <div role="tablist" aria-label="เลือกสไลด์แบนเนอร์" className="flex items-center gap-2">
            {liveSlides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`สไลด์ที่ ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#04A148] sm:bg-[#FFF08A]'
                      : 'w-2 bg-[#CBD8D0] sm:bg-white/55 hover:bg-[#82C39C] sm:hover:bg-white/85'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsUserPaused((prev) => !prev)}
            aria-label={isUserPaused ? 'เล่นสไลด์อัตโนมัติ' : 'หยุดสไลด์อัตโนมัติ'}
            className="ml-1 rounded-full bg-[#EFF5F1] sm:bg-white/15 px-2 py-0.5 text-[10px] font-bold text-[#2D4738] sm:text-white hover:bg-[#E1EFE6] sm:hover:bg-white/25 transition"
          >
            {isUserPaused ? 'เล่น' : 'หยุด'}
          </button>
        </div>
      )}
    </section>
  );
}
