/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HeroSlide } from '@/types/retail';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import {
  IconArrowLeft,
  IconChevronRight,
  IconCrown,
  IconPin,
  IconSparkle,
  IconStore,
  IconTag,
} from '@/components/ui/Icons';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

interface HeroBannerProps {
  slides: HeroSlide[];
}

export default function HeroBanner({ slides }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = slides.length;
  const currentSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [totalSlides, isPaused]);

  if (!currentSlide) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const renderAction = (
    cta: { label: string; href: string },
    variant: 'primary' | 'secondary',
  ) => {
    const className =
      variant === 'primary'
        ? 'inline-flex items-center justify-center gap-2 rounded-full bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] px-6 py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(2,122,54,0.22)] transition'
        : 'inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F2FAF5] active:scale-[0.98] px-6 py-3.5 text-sm sm:text-[15px] font-bold text-[#027A36] border border-[#04A148]/30 transition';

    // Use standard anchor for /miniapp so LIFF initializes cleanly across route groups
    if (cta.href === MINIAPP_ROUTES.ENTRY) {
      return (
        <a href={cta.href} className={className}>
          <span>{cta.label}</span>
          <IconChevronRight className="w-4 h-4" />
        </a>
      );
    }

    return (
      <Link href={cta.href} className={className}>
        <span>{cta.label}</span>
        <IconChevronRight className="w-4 h-4" />
      </Link>
    );
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="แบนเนอร์ไฮไลต์ เตือนใจพาณิชย์"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="bg-[#F3F9F5] border-b border-[#E1ECE5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left: Editorial Copy & CTAs */}
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#04A148]/20 px-3.5 py-1.5 text-xs font-extrabold text-[#027A36] shadow-2xs">
              <IconSparkle className="w-3.5 h-3.5 text-[#04A148]" />
              <span>{currentSlide.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0C2918] tracking-tight leading-[1.2]">
              {currentSlide.headline}
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#3E584A] leading-relaxed max-w-xl">
              {currentSlide.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {renderAction(currentSlide.primaryCta, 'primary')}
              {currentSlide.secondaryCta &&
                renderAction(currentSlide.secondaryCta, 'secondary')}
            </div>

            {/* Carousel Controls (Multi-banner ready) */}
            {totalSlides > 1 && (
              <div className="pt-3 flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="แบนเนอร์ก่อนหน้า"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBE0D3] bg-white text-[#0C2918] hover:border-[#04A148] hover:text-[#027A36] transition"
                  >
                    <IconArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="แบนเนอร์ถัดไป"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBE0D3] bg-white text-[#0C2918] hover:border-[#04A148] hover:text-[#027A36] transition"
                  >
                    <IconChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="เลือกสไลด์แบนเนอร์"
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`แบนเนอร์ที่ ${idx + 1}: ${slide.headline}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          isActive
                            ? 'w-8 bg-[#04A148]'
                            : 'w-2.5 bg-[#BFD8C8] hover:bg-[#82C39C]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Prominent Retail Visual Showcase */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-[26px] border border-[#04A148]/18 bg-white shadow-[0_18px_44px_-16px_rgba(8,56,30,0.22)]">
              <img
                src={currentSlide.image}
                alt={currentSlide.imageAlt}
                width={800}
                height={540}
                className="block w-full aspect-[800/540] object-cover"
              />
              {currentSlide.highlightStat && (
                <div className="hidden sm:flex items-center gap-3 absolute bottom-4 left-4 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-md border border-[#04A148]/15">
                  <span className="text-base font-black text-[#027A36] tabular-nums">
                    {currentSlide.highlightStat.value}
                  </span>
                  <span className="h-4 w-px bg-[#D7E6DD]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#294335]">
                    {currentSlide.highlightStat.label}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Retail Quick-Navigation Strip (Inspired by Thai Retail Service Bars) */}
      <div className="bg-white border-t border-[#E1ECE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-[#E8F0EB]">
            <Link
              href={RETAIL_ROUTES.PROMOTIONS}
              className="group flex items-center gap-3 py-4 px-3 sm:px-5 hover:bg-[#F6FBF8] transition"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#C81622]">
                <IconTag className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] truncate">
                  โปรโมชั่นล่าสุด
                </p>
                <p className="text-xs text-gray-500 truncate">ดีลคุ้มและสิทธิ์สมาชิก</p>
              </div>
            </Link>

            <Link
              href={RETAIL_ROUTES.BRANCHES}
              className="group flex items-center gap-3 py-4 px-3 sm:px-5 hover:bg-[#F6FBF8] transition"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36]">
                <IconPin className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] truncate">
                  สาขาใกล้ฉัน
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {TUENJAI_COMPANY_INFO.branchCount} สาขา ทั่วภาคใต้
                </p>
              </div>
            </Link>

            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="group flex items-center gap-3 py-4 px-3 sm:px-5 hover:bg-[#F6FBF8] transition"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#854D0E]">
                <IconCrown className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] truncate">
                  TJ Member
                </p>
                <p className="text-xs text-gray-500 truncate">บัตรสมาชิก &amp; แต้มสะสม</p>
              </div>
            </a>

            <Link
              href={RETAIL_ROUTES.NEWS}
              className="group flex items-center gap-3 py-4 px-3 sm:px-5 hover:bg-[#F6FBF8] transition"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1D4ED8]">
                <IconStore className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] truncate">
                  ข่าวสาร &amp; กิจกรรม
                </p>
                <p className="text-xs text-gray-500 truncate">อัปเดตจากเตือนใจพาณิชย์</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
