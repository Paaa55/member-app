/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { DAILY_AND_HOT_DEALS } from '@/data/retail/homeShowcase';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';

export default function DailyAndHotDealsSection() {
  const { daily, hotDrop } = DAILY_AND_HOT_DEALS;

  return (
    <section
      id="hot-promotions"
      aria-label="โปรดีๆ มีให้ทุกวัน และ ลดอย่างแรง"
      className="bg-white py-9 sm:py-12 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Column: โปรดีๆ มีให้ทุกวัน */}
          <div>
            <div className="flex items-baseline justify-between gap-4 pb-3 mb-4 border-b border-[#E7EFEA]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#027A36] tracking-tight">
                โปรดีๆ มีให้ทุกวัน
              </h2>
              <Link
                href={RETAIL_ROUTES.PROMOTIONS}
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[#5A6E62] hover:text-[#027A36] transition shrink-0"
              >
                <span>ดูทั้งหมด</span>
                <IconChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <Link href={daily.href} className="group block space-y-3">
              <div className="overflow-hidden rounded-xl border border-[#EAEFEE] shadow-[0_4px_16px_rgba(12,41,24,0.06)]">
                <img
                  src={daily.image}
                  alt={daily.imageAlt}
                  width={640}
                  height={300}
                  loading="lazy"
                  className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm sm:text-base font-extrabold text-[#0C2918] group-hover:text-[#027A36] transition">
                  {daily.title}
                </h3>
                <p className="text-xs text-[#617569]">{daily.subtitle}</p>
              </div>
            </Link>
          </div>

          {/* Right Column: ลดอย่างแรง */}
          <div>
            <div className="flex items-baseline justify-between gap-4 pb-3 mb-4 border-b border-[#E7EFEA]">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#E61E2A] tracking-tight">
                ลดอย่างแรง
              </h2>
              <Link
                href={RETAIL_ROUTES.PROMOTIONS}
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[#5A6E62] hover:text-[#E61E2A] transition shrink-0"
              >
                <span>ดูทั้งหมด</span>
                <IconChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <Link href={hotDrop.href} className="group block space-y-3">
              <div className="overflow-hidden rounded-xl border border-[#F3DCDE] shadow-[0_4px_16px_rgba(230,30,42,0.08)]">
                <img
                  src={hotDrop.image}
                  alt={hotDrop.imageAlt}
                  width={640}
                  height={300}
                  loading="lazy"
                  className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm sm:text-base font-extrabold text-[#0C2918] group-hover:text-[#E61E2A] transition">
                  {hotDrop.title}
                </h3>
                <p className="text-xs text-[#617569]">{hotDrop.subtitle}</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
