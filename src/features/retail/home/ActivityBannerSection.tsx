/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ActivityBannerSlide } from '@/data/retail/homeShowcase';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';

interface ActivityBannerSectionProps {
  slides: ActivityBannerSlide[];
}

export default function ActivityBannerSection({ slides }: ActivityBannerSectionProps) {
  const activeSlide = slides[0];
  if (!activeSlide) return null;

  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="bg-white pt-9 pb-6 sm:pt-12 sm:pb-8 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b border-[#E7EFEA]">
          <h2
            id="activities-heading"
            className="text-lg sm:text-xl font-extrabold text-[#027A36] tracking-tight"
          >
            กิจกรรม
          </h2>
          <Link
            href={RETAIL_ROUTES.NEWS}
            className="inline-flex items-center gap-0.5 text-xs font-bold text-[#5A6E62] hover:text-[#027A36] transition shrink-0"
          >
            <span>ดูทั้งหมด</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Full-Width Rich Green Community Activity Banner */}
      <div className="w-full bg-[#052E18]">
        <div className="max-w-[1600px] mx-auto">
          <Link href={activeSlide.href} aria-label={activeSlide.title} className="group block overflow-hidden">
            <img
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              width={1440}
              height={360}
              loading="lazy"
              className="block w-full aspect-[16/7] sm:aspect-[1440/360] max-h-[380px] object-cover group-hover:scale-[1.01] transition-transform duration-500"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
