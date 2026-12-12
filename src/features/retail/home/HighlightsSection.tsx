/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { HighlightItem } from '@/data/retail/homeShowcase';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';

interface HighlightsSectionProps {
  items: HighlightItem[];
}

export default function HighlightsSection({ items }: HighlightsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="highlights-heading"
      className="bg-white py-9 sm:py-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b border-[#E7EFEA]">
          <h2
            id="highlights-heading"
            className="text-lg sm:text-xl font-extrabold text-[#027A36] tracking-tight"
          >
            ไฮไลต์
          </h2>
          <Link
            href={RETAIL_ROUTES.NEWS}
            className="inline-flex items-center gap-0.5 text-xs font-bold text-[#5A6E62] hover:text-[#027A36] transition shrink-0"
          >
            <span>ดูทั้งหมด</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item) => {
            const cardInner = (
              <article className="group flex flex-col h-full">
                <div className="overflow-hidden rounded-xl border border-[#E7EFEA] bg-[#F4F8F5]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={640}
                    height={380}
                    loading="lazy"
                    className="block w-full aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="pt-3 flex-1 flex flex-col justify-between gap-2">
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-snug line-clamp-2 transition">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#617569] leading-relaxed line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#E61E2A] pt-1">
                    <span>รายละเอียด</span>
                    <IconChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            );

            return item.isExternalMiniApp ? (
              <a key={item.id} href={item.href} className="block h-full">
                {cardInner}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className="block h-full">
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
