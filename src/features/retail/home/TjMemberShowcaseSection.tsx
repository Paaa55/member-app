/* eslint-disable @next/next/no-img-element */
'use client';

import { useMemo } from 'react';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { IconChevronRight, IconCrown } from '@/components/ui/Icons';
import LineAddFriendQrCard from '@/components/retail/LineAddFriendQrCard';
import RevealOnScroll from '@/components/retail/RevealOnScroll';
import { useRetailHomeCms } from '@/features/retail/home/RetailHomeCmsProvider';
import { extractMemberClubBlocks } from '@/services/cmsApi';

export default function TjMemberShowcaseSection() {
  const { blocks, isLoading } = useRetailHomeCms();
  const { leftMain, rightTop, rightBottom } = useMemo(
    () => extractMemberClubBlocks(blocks),
    [blocks],
  );

  const hasRightSlots = Boolean(rightTop || rightBottom);
  const hasAnyBento = Boolean(leftMain || hasRightSlots);

  return (
    <section
      aria-labelledby="tj-member-showcase-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#06321B] via-[#074424] to-[#042413] text-white py-11 sm:py-14"
    >
      <div className="absolute inset-0 tj-card-mesh opacity-20 pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#10B981]/20 blur-3xl tj-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#FFF08A]/14 blur-3xl tj-float-reverse"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Elevated VIP Heading Row */}
        <RevealOnScroll direction="up">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-white/15">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF08A]/18 border border-[#FFF08A]/35 px-3 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#FFF08A]">
                <IconCrown className="w-3.5 h-3.5" />
                <span>TJ MEMBER CLUB</span>
              </span>
              <h2
                id="tj-member-showcase-heading"
                className="text-xl sm:text-2xl font-extrabold text-white tracking-tight"
              >
                สิทธิพิเศษ <span className="text-[#FFF08A]">คลับสมาชิก TJ Member</span>
              </h2>
            </div>

            <a
              href={MINIAPP_ROUTES.ENTRY}
              className="tj-sheen group inline-flex items-center gap-1.5 rounded-full bg-[#FFF08A] hover:bg-[#FDE047] hover:-translate-y-0.5 px-4 py-2 text-xs font-extrabold text-[#062E18] shadow-sm hover:shadow-lg transition-all duration-300 shrink-0"
            >
              <IconCrown className="w-3.5 h-3.5" />
              <span>เข้าสู่ TJ Member</span>
              <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </RevealOnScroll>

        {/* Asymmetric VIP Bento (only renders live CMS slots) */}
        {isLoading ? (
          <div aria-hidden="true" className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-6 rounded-2xl bg-white/8 border border-white/15 p-3 space-y-3">
              <div className="w-full aspect-square rounded-xl bg-white/15 animate-pulse" />
              <div className="px-1 space-y-1.5">
                <div className="h-5 w-3/4 rounded-md bg-white/15 animate-pulse" />
                <div className="h-3.5 w-2/3 rounded-md bg-white/10 animate-pulse" />
              </div>
            </div>
            <div className="md:col-span-6 flex flex-col gap-5">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/8 border border-white/15 p-3 space-y-2.5"
                >
                  <div className="w-full aspect-[640/300] rounded-xl bg-white/15 animate-pulse" />
                  <div className="px-1 space-y-1.5">
                    <div className="h-4 w-3/4 rounded-md bg-white/15 animate-pulse" />
                    <div className="h-3.5 w-2/3 rounded-md bg-white/10 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : hasAnyBento ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {leftMain && (
              <RevealOnScroll
                direction="left"
                className={hasRightSlots ? 'md:col-span-6' : 'md:col-span-6 md:col-start-4'}
              >
                <a
                  href={leftMain.href}
                  className="group block rounded-2xl bg-white/8 border border-white/15 p-3 hover:bg-white/12 hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-3"
                >
                  <div className="overflow-hidden rounded-xl shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
                    <img
                      src={leftMain.image}
                      alt={leftMain.imageAlt}
                      width={540}
                      height={540}
                      loading="lazy"
                      className="block w-full aspect-square object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="px-1 space-y-0.5">
                    <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-[#FFF08A] transition">
                      {leftMain.title}
                    </h3>
                    {leftMain.subtitle && (
                      <p className="text-xs text-emerald-100/80">{leftMain.subtitle}</p>
                    )}
                  </div>
                </a>
              </RevealOnScroll>
            )}

            {hasRightSlots && (
              <RevealOnScroll
                direction="right"
                delayMs={100}
                className={leftMain ? 'md:col-span-6 flex flex-col gap-5' : 'md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-5'}
              >
                {rightTop && (
                  <a
                    href={rightTop.href}
                    className="group block rounded-2xl bg-white/8 border border-white/15 p-3 hover:bg-white/12 hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-2.5"
                  >
                    <div className="overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                      <img
                        src={rightTop.image}
                        alt={rightTop.imageAlt}
                        width={640}
                        height={340}
                        loading="lazy"
                        className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                    <div className="px-1 space-y-0.5">
                      <h3 className="text-sm font-extrabold text-white group-hover:text-[#FFF08A] transition">
                        {rightTop.title}
                      </h3>
                      {rightTop.subtitle && (
                        <p className="text-xs text-emerald-100/80">{rightTop.subtitle}</p>
                      )}
                    </div>
                  </a>
                )}

                {rightBottom && (
                  <a
                    href={rightBottom.href}
                    className="group block rounded-2xl bg-white/8 border border-white/15 p-3 hover:bg-white/12 hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-2.5"
                  >
                    <div className="overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                      <img
                        src={rightBottom.image}
                        alt={rightBottom.imageAlt}
                        width={640}
                        height={340}
                        loading="lazy"
                        className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                    <div className="px-1 space-y-0.5">
                      <h3 className="text-sm font-extrabold text-white group-hover:text-[#FFF08A] transition">
                        {rightBottom.title}
                      </h3>
                      {rightBottom.subtitle && (
                        <p className="text-xs text-emerald-100/80">{rightBottom.subtitle}</p>
                      )}
                    </div>
                  </a>
                )}
              </RevealOnScroll>
            )}
          </div>
        ) : null}

        {/* Scannable LINE Add Friend QR Strip */}
        <RevealOnScroll direction="up" delayMs={140}>
          <LineAddFriendQrCard variant="showcase" />
        </RevealOnScroll>
      </div>
    </section>
  );
}
