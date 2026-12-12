/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { IconChevronRight } from '@/components/ui/Icons';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { Campaign } from '@/types/retail';

interface SeasonalCampaignsSectionProps {
  campaigns: Campaign[];
}

export default function SeasonalCampaignsSection({
  campaigns,
}: SeasonalCampaignsSectionProps) {
  if (campaigns.length === 0) return null;

  return (
    <section
      aria-labelledby="home-seasonal-campaigns-heading"
      className="bg-white py-10 sm:py-14 border-b border-[#E4ECE7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#027A36]">
              แคมเปญตามฤดูกาล &amp; กิจกรรมโปรโมชั่น
            </p>
            <h2
              id="home-seasonal-campaigns-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight mt-1"
            >
              แคมเปญพิเศษประจำฤดูกาล
            </h2>
          </div>
          <span className="self-start sm:self-end rounded bg-[#F2F7F4] border border-[#D8E5DD] px-2.5 py-1 text-[11px] font-bold text-[#3D5B4A]">
            แคมเปญตัวอย่าง · DEMO
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {campaigns.map((campaign) => {
            const isMiniApp = campaign.ctaHref === MINIAPP_ROUTES.ENTRY;
            const badgeTone =
              campaign.tone === 'red'
                ? 'bg-[#E61E2A] text-white'
                : campaign.tone === 'amber'
                  ? 'bg-[#FFF08A] text-[#062E18]'
                  : 'bg-[#027A36] text-white';

            const inner = (
              <article className="group h-full flex flex-col overflow-hidden rounded-xl border border-[#DCE6E0] bg-[#FAFDFB] hover:border-[#04A148]/50 transition">
                <div className="relative overflow-hidden bg-[#063B1F]">
                  <img
                    src={campaign.image}
                    alt={campaign.imageAlt}
                    width={640}
                    height={340}
                    loading="lazy"
                    className="block w-full aspect-[640/340] object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded px-2.5 py-0.5 text-[11px] font-black ${badgeTone}`}
                  >
                    {campaign.badge}
                  </span>
                </div>

                <div className="flex-1 p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#027A36]">
                      {campaign.periodLabel}
                    </p>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0C2918] group-hover:text-[#027A36] leading-snug">
                      {campaign.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A6254] leading-relaxed">
                      {campaign.subtitle}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 pt-2 text-xs font-extrabold text-[#027A36]">
                    <span>{campaign.ctaLabel}</span>
                    <IconChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            );

            return isMiniApp ? (
              <a key={campaign.id} href={campaign.ctaHref} className="block h-full">
                {inner}
              </a>
            ) : (
              <Link key={campaign.id} href={campaign.ctaHref} className="block h-full">
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
