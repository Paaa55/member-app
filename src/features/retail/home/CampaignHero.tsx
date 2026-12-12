/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Banner } from '@/types/retail';
import { MINIAPP_ROUTES } from '@/lib/routes';
import {
  IconArrowLeft,
  IconChevronRight,
  IconCrown,
  IconTag,
} from '@/components/ui/Icons';

interface CampaignHeroProps {
  banners: Banner[];
}

export default function CampaignHero({ banners }: CampaignHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = banners.length;
  const activeBanner = banners[activeIndex] ?? banners[0];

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
    }, 6500);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  if (!activeBanner) return null;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const renderCta = (cta: { label: string; href: string }, primary: boolean) => {
    const className = primary
      ? 'inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FFF08A] hover:bg-[#FDE047] active:scale-[0.98] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#062E18] shadow-sm transition'
      : 'inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/14 hover:bg-white/22 border border-white/30 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition';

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
      aria-label="แคมเปญโปรโมชั่นหลัก เตือนใจพาณิชย์"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="bg-[#F4F7F5] border-b border-[#E2EAE5] py-4 sm:py-5 lg:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Main Campaign Banner Carousel (8 cols on Desktop) */}
          <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-[#04A148]/20 bg-[#04A148] shadow-[0_12px_30px_-14px_rgba(6,59,31,0.3)] flex flex-col">
            {/* Campaign Visual Stage (Unobstructed artwork on Desktop & Mobile) */}
            <div className="relative w-full overflow-hidden">
              <img
                src={activeBanner.desktopImage}
                alt={activeBanner.imageAlt}
                width={880}
                height={460}
                className="block w-full aspect-[16/9] sm:aspect-[880/420] object-cover"
              />
            </div>

            {/* Integrated Merchandising Action Bar */}
            <div className="bg-[#063B1F] text-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  {activeBanner.badge && (
                    <span className="inline-flex items-center rounded bg-[#E61E2A] px-2 py-0.5 text-[11px] font-black text-white">
                      {activeBanner.badge}
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-[#86EFAC]">
                    {activeBanner.eyebrow}
                  </span>
                </div>
                <h1 className="text-base sm:text-xl font-extrabold text-white leading-snug">
                  {activeBanner.headline}
                </h1>
                <p className="text-xs text-emerald-100/85 line-clamp-1 sm:line-clamp-2">
                  {activeBanner.supportingText}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                {renderCta(activeBanner.primaryCta, true)}
                {activeBanner.secondaryCta && renderCta(activeBanner.secondaryCta, false)}
              </div>
            </div>

            {/* Slide Indicator Dots & Prev/Next Controls */}
            {total > 1 && (
              <div
                className="bg-[#052E18] px-4 sm:px-6 py-2 flex items-center justify-between gap-2"
                role="tablist"
                aria-label="เลือกสไลด์แคมเปญ"
              >
                <div className="flex items-center gap-1.5">
                  {banners.map((banner, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={banner.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`สไลด์ที่ ${idx + 1}: ${banner.headline}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          isActive ? 'w-7 bg-[#FFF08A]' : 'w-2 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-emerald-200/80 tabular-nums">
                    แคมเปญ {activeIndex + 1} / {total}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="แคมเปญก่อนหน้า"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 hover:bg-white/25 text-white transition"
                    >
                      <IconArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="แคมเปญถัดไป"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 hover:bg-white/25 text-white transition"
                    >
                      <IconChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Side Companion Promotional Merchandising Slots (4 cols on Desktop, 2-col row on Mobile) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Side Promo 1: Hot Product Deals Jump */}
            <Link
              href="/#hot-promotions"
              className="group relative overflow-hidden rounded-2xl border border-[#F0C8CC] bg-[#FFF5F5] p-5 flex flex-col justify-between gap-3 hover:border-[#E61E2A]/60 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-[#E61E2A] px-2.5 py-1 text-[11px] font-black text-white">
                    <IconTag className="w-3.5 h-3.5" />
                    <span>HOT DEALS · DEMO</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#B91C1C]">ลดสูงสุด 26%</span>
                </div>
                <h2 className="text-lg font-extrabold text-[#0C2918] group-hover:text-[#B91C1C] leading-snug">
                  สินค้าลดแรงประจำสัปดาห์
                </h2>
                <p className="text-xs text-[#4A6254] leading-relaxed">
                  ข้าวสาร น้ำมันพืช ผงซักฟอก และของใช้ในบ้านราคาโปรโมชั่นตัวอย่าง
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C81622]">
                <span>ดูดีลสินค้าลดแรง</span>
                <IconChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            {/* Side Promo 2: TJ Member Exclusive Entry */}
            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="group relative overflow-hidden rounded-2xl border border-[#04A148]/25 bg-[#08381E] text-white p-5 flex flex-col justify-between gap-3 hover:bg-[#062E18] transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-[#FFF08A] px-2.5 py-1 text-[11px] font-black text-[#062E18]">
                    <IconCrown className="w-3.5 h-3.5" />
                    <span>TJ MEMBER</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#86EFAC]">25฿ = 1 แต้ม</span>
                </div>
                <h2 className="text-lg font-extrabold text-white leading-snug">
                  เปิดบัตรสมาชิกดิจิทัล &amp; คูปองส่วนลด
                </h2>
                <p className="text-xs text-emerald-100/85 leading-relaxed">
                  สแกนบาร์โค้ดสะสมแต้ม รับสิทธิ์วันศุกร์แต้ม x2 และของขวัญเดือนเกิดทุกสาขา
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FFF08A]">
                <span>เข้าใช้งาน TJ Member</span>
                <IconChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
