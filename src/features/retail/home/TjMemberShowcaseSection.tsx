/* eslint-disable @next/next/no-img-element */
import { MemberBentoData } from '@/data/retail/homeShowcase';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { IconChevronRight, IconCrown } from '@/components/ui/Icons';
import LineAddFriendQrCard from '@/components/retail/LineAddFriendQrCard';

interface TjMemberShowcaseSectionProps {
  data: MemberBentoData;
}

export default function TjMemberShowcaseSection({ data }: TjMemberShowcaseSectionProps) {
  const { leftMain, rightTop, rightBottom } = data;

  return (
    <section
      aria-labelledby="tj-member-showcase-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#06321B] via-[#074424] to-[#042413] text-white py-11 sm:py-14 tj-scroll-reveal"
    >
      <div className="absolute inset-0 tj-card-mesh opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Elevated VIP Heading Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-white/15">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF08A]/18 border border-[#FFF08A]/35 px-3 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#FFF08A]">
              <IconCrown className="w-3.5 h-3.5" />
              <span>EXCLUSIVE MEMBERSHIP</span>
            </span>
            <h2
              id="tj-member-showcase-heading"
              className="text-xl sm:text-2xl font-extrabold text-white tracking-tight"
            >
              สมาชิก <span className="text-[#FFF08A]">TJ Member</span> ยิ่งช้อป ยิ่งคุ้ม
            </h2>
          </div>

          <a
            href={MINIAPP_ROUTES.ENTRY}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF08A] hover:bg-[#FDE047] px-4 py-2 text-xs font-extrabold text-[#062E18] shadow-sm transition shrink-0"
          >
            <IconCrown className="w-3.5 h-3.5" />
            <span>เข้าสู่ TJ Member</span>
            <IconChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Asymmetric VIP Bento: 1 Tall Square Left + 2 Stacked Wide Banners Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Left Main TJ Member Poster */}
          <a
            href={leftMain.href}
            className="md:col-span-6 group block rounded-2xl bg-white/8 border border-white/15 p-3 hover:bg-white/12 transition space-y-3"
          >
            <div className="overflow-hidden rounded-xl shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
              <img
                src={leftMain.image}
                alt={leftMain.imageAlt}
                width={540}
                height={540}
                loading="lazy"
                className="block w-full aspect-square object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="px-1 space-y-0.5">
              <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-[#FFF08A] transition">
                {leftMain.title}
              </h3>
              <p className="text-xs text-emerald-100/80">{leftMain.subtitle}</p>
            </div>
          </a>

          {/* Right 2 Stacked Member Perk Banners */}
          <div className="md:col-span-6 flex flex-col gap-5">
            <a
              href={rightTop.href}
              className="group block rounded-2xl bg-white/8 border border-white/15 p-3 hover:bg-white/12 transition space-y-2.5"
            >
              <div className="overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                <img
                  src={rightTop.image}
                  alt={rightTop.imageAlt}
                  width={640}
                  height={340}
                  loading="lazy"
                  className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="px-1 space-y-0.5">
                <h3 className="text-sm font-extrabold text-white group-hover:text-[#FFF08A] transition">
                  {rightTop.title}
                </h3>
                <p className="text-xs text-emerald-100/80">{rightTop.subtitle}</p>
              </div>
            </a>

            <a
              href={rightBottom.href}
              className="group block rounded-2xl bg-white/8 border border-white/15 p-3 hover:bg-white/12 transition space-y-2.5"
            >
              <div className="overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                <img
                  src={rightBottom.image}
                  alt={rightBottom.imageAlt}
                  width={640}
                  height={340}
                  loading="lazy"
                  className="block w-full aspect-[640/300] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="px-1 space-y-0.5">
                <h3 className="text-sm font-extrabold text-white group-hover:text-[#FFF08A] transition">
                  {rightBottom.title}
                </h3>
                <p className="text-xs text-emerald-100/80">{rightBottom.subtitle}</p>
              </div>
            </a>
          </div>
        </div>

        {/* Scannable Mock LINE Add Friend QR Strip */}
        <LineAddFriendQrCard variant="showcase" />
      </div>
    </section>
  );
}
