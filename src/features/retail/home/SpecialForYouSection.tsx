/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { SpecialForYouData } from '@/data/retail/homeShowcase';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';

interface SpecialForYouSectionProps {
  data: SpecialForYouData;
}

export default function SpecialForYouSection({ data }: SpecialForYouSectionProps) {
  const { leftPoster, rightTopBanner, rightMiniDeals } = data;
  const leftIsMiniApp = leftPoster.href === MINIAPP_ROUTES.ENTRY;

  return (
    <section
      aria-labelledby="special-for-you-heading"
      className="bg-gradient-to-b from-[#F4FAF6] via-[#F9FCF9] to-white py-10 sm:py-13 tj-scroll-reveal"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Elevated Section Heading Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-[#E1EDE6]">
          <div className="space-y-1">
            <span className="inline-flex items-center rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#C81622]">
              SPECIAL FOR YOU
            </span>
            <h2
              id="special-for-you-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0C2918] tracking-tight"
            >
              พิเศษสำหรับคุณ <span className="text-[#027A36]">คุ้มทุกวัน</span>
            </h2>
          </div>
          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="inline-flex items-center gap-1 rounded-full border border-[#CBE4D5] bg-white hover:bg-[#027A36] hover:text-white hover:border-[#027A36] px-4 py-1.5 text-xs font-bold text-[#027A36] transition shrink-0"
          >
            <span>ดูโปรโมชั่นทั้งหมด</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Asymmetric Bento Grid: 1 Tall Poster Left + Top Wide Banner & 2 Mini Cards Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left Tall Feature Poster */}
          <div className="md:col-span-5 flex flex-col">
            {leftIsMiniApp ? (
              <a
                href={leftPoster.href}
                className="group block flex-1 overflow-hidden rounded-xl border border-[#EAEFEE] shadow-[0_4px_16px_rgba(12,41,24,0.06)] hover:shadow-[0_10px_24px_rgba(12,41,24,0.12)] transition"
              >
                <img
                  src={leftPoster.image}
                  alt={leftPoster.imageAlt}
                  width={540}
                  height={600}
                  className="block h-full w-full aspect-[9/10] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </a>
            ) : (
              <Link
                href={leftPoster.href}
                className="group block flex-1 overflow-hidden rounded-xl border border-[#EAEFEE] shadow-[0_4px_16px_rgba(12,41,24,0.06)] hover:shadow-[0_10px_24px_rgba(12,41,24,0.12)] transition"
              >
                <img
                  src={leftPoster.image}
                  alt={leftPoster.imageAlt}
                  width={540}
                  height={600}
                  className="block h-full w-full aspect-[9/10] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
            )}
          </div>

          {/* Right Stacked Column */}
          <div className="md:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
            {/* Top Wide Promotional Banner */}
            <Link
              href={rightTopBanner.href}
              className="group block overflow-hidden rounded-xl border border-[#EAEFEE] shadow-[0_4px_16px_rgba(12,41,24,0.06)] hover:shadow-[0_10px_24px_rgba(12,41,24,0.12)] transition"
            >
              <img
                src={rightTopBanner.image}
                alt={rightTopBanner.imageAlt}
                width={680}
                height={340}
                className="block w-full aspect-[2/1] object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>

            {/* Bottom 2 Side-by-Side Compact Promo Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rightMiniDeals.map((deal) => (
                <Link
                  key={deal.id}
                  href={deal.href}
                  className="group flex items-center gap-3.5 rounded-xl border border-[#E7EFEA] bg-white p-3 hover:border-[#04A148]/45 hover:shadow-sm transition"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F6F7F6] border border-[#ECEFED]">
                    <img
                      src={deal.image}
                      alt={deal.imageAlt}
                      width={160}
                      height={160}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-1.5 left-1.5 rounded bg-[#E61E2A] px-1.5 py-0.5 text-[10px] font-black text-white">
                      {deal.priceNote}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-snug line-clamp-2">
                      {deal.title}
                    </h3>
                    <p className="text-xs text-[#556B5E] leading-relaxed line-clamp-2">
                      {deal.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
