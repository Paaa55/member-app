/* eslint-disable @next/next/no-img-element */
import { MemberBentoData } from '@/data/retail/homeShowcase';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { IconChevronRight } from '@/components/ui/Icons';

interface TjMemberShowcaseSectionProps {
  data: MemberBentoData;
}

export default function TjMemberShowcaseSection({ data }: TjMemberShowcaseSectionProps) {
  const { leftMain, rightTop, rightBottom } = data;

  return (
    <section
      aria-labelledby="tj-member-showcase-heading"
      className="bg-white py-9 sm:py-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Clean Heading Row */}
        <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b border-[#E7EFEA]">
          <h2
            id="tj-member-showcase-heading"
            className="text-lg sm:text-xl font-extrabold text-[#027A36] tracking-tight"
          >
            สมาชิก TJ Member
          </h2>
          <a
            href={MINIAPP_ROUTES.ENTRY}
            className="inline-flex items-center gap-0.5 text-xs font-bold text-[#5A6E62] hover:text-[#027A36] transition shrink-0"
          >
            <span>เข้าสู่ TJ Member</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Exact Reference-Inspired Bento: 1 Tall Square Left + 2 Stacked Wide Banners Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Left Main TJ Member Poster */}
          <a href={leftMain.href} className="md:col-span-6 group block space-y-3">
            <div className="overflow-hidden rounded-xl border border-[#E5EFE9] shadow-[0_4px_18px_rgba(12,41,24,0.08)]">
              <img
                src={leftMain.image}
                alt={leftMain.imageAlt}
                width={540}
                height={540}
                loading="lazy"
                className="block w-full aspect-square object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0C2918] group-hover:text-[#027A36] transition">
                {leftMain.title}
              </h3>
              <p className="text-xs text-[#617569]">{leftMain.subtitle}</p>
            </div>
          </a>

          {/* Right 2 Stacked Member Perk Banners */}
          <div className="md:col-span-6 flex flex-col gap-5">
            <a href={rightTop.href} className="group block space-y-2.5">
              <div className="overflow-hidden rounded-xl border border-[#E5EFE9] shadow-[0_4px_16px_rgba(12,41,24,0.07)]">
                <img
                  src={rightTop.image}
                  alt={rightTop.imageAlt}
                  width={640}
                  height={340}
                  loading="lazy"
                  className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] transition">
                  {rightTop.title}
                </h3>
                <p className="text-xs text-[#617569]">{rightTop.subtitle}</p>
              </div>
            </a>

            <a href={rightBottom.href} className="group block space-y-2.5">
              <div className="overflow-hidden rounded-xl border border-[#E5EFE9] shadow-[0_4px_16px_rgba(12,41,24,0.07)]">
                <img
                  src={rightBottom.image}
                  alt={rightBottom.imageAlt}
                  width={640}
                  height={340}
                  loading="lazy"
                  className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] transition">
                  {rightBottom.title}
                </h3>
                <p className="text-xs text-[#617569]">{rightBottom.subtitle}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
