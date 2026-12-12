/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HomeBannerSlide } from '@/data/retail/homeShowcase';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { IconArrowLeft, IconChevronRight } from '@/components/ui/Icons';

interface FullBleedHeroProps {
  slides: HomeBannerSlide[];
}

export default function FullBleedHero({ slides }: FullBleedHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = slides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (total <= 1 || isPaused) return;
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
  }, [total, isPaused]);

  if (!activeSlide) return null;

  const isMiniApp = activeSlide.href === MINIAPP_ROUTES.ENTRY;

  const bannerContent = (
    <img
      src={activeSlide.image}
      alt={activeSlide.imageAlt}
      width={1440}
      height={420}
      className="block w-full aspect-[1440/420] max-h-[440px] object-cover"
    />
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="แบนเนอร์แคมเปญหลัก เตือนใจพาณิชย์"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full bg-white overflow-hidden"
    >
      <h1 className="sr-only">
        เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน โปรโมชั่น สินค้าแนะนำ กิจกรรม และสมาชิก TJ Member
      </h1>

      <div className="w-full bg-[#04A148]">
        <div className="max-w-[1600px] mx-auto relative">
          {isMiniApp ? (
            <a href={activeSlide.href} aria-label={activeSlide.title} className="block">
              {bannerContent}
            </a>
          ) : (
            <Link href={activeSlide.href} aria-label={activeSlide.title} className="block">
              {bannerContent}
            </Link>
          )}

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                aria-label="แบนเนอร์ก่อนหน้า"
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-xs transition"
              >
                <IconArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                aria-label="แบนเนอร์ถัดไป"
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-xs transition"
              >
                <IconChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {total > 1 && (
        <div
          role="tablist"
          aria-label="เลือกสไลด์แบนเนอร์"
          className="flex items-center justify-center gap-2 py-2.5 bg-white sm:bg-black/30 sm:px-3 sm:py-1.5 sm:rounded-full sm:backdrop-blur-xs sm:absolute sm:bottom-3 sm:left-1/2 sm:-translate-x-1/2"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`สไลด์ที่ ${idx + 1}: ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  isActive
                    ? 'w-6 bg-[#04A148] sm:bg-[#FFF08A]'
                    : 'w-2 bg-[#CBD8D0] sm:bg-white/55 hover:bg-[#82C39C] sm:hover:bg-white/85'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
