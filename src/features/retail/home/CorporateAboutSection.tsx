import Link from 'next/link';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { RETAIL_ROUTES } from '@/lib/routes';
import { IconChevronRight, IconPhone, IconPin } from '@/components/ui/Icons';

export default function CorporateAboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="home-about-heading"
      className="bg-[#FAFDFB] py-16 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Corporate Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#027A36]">
              <span className="h-1.5 w-5 rounded-full bg-[#04A148]" aria-hidden="true" />
              <span>เกี่ยวกับองค์กร</span>
            </p>

            <h2
              id="home-about-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight leading-snug"
            >
              {TUENJAI_COMPANY_INFO.legalNameTh}
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#4A6254] leading-relaxed">
              {TUENJAI_COMPANY_INFO.aboutOverview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Verified Headquarters & Call Center Info */}
            <div className="pt-2 space-y-2 text-xs sm:text-sm text-[#294335] border-t border-[#DFECE4]">
              <p className="flex items-start gap-2 pt-3">
                <IconPin className="w-4 h-4 text-[#027A36] shrink-0 mt-0.5" />
                <span>{TUENJAI_COMPANY_INFO.headquartersAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <IconPhone className="w-4 h-4 text-[#027A36] shrink-0" />
                <span>
                  สำนักงานใหญ่ {TUENJAI_COMPANY_INFO.officePhone} · Call Center{' '}
                  {TUENJAI_COMPANY_INFO.callCenterPhone}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={RETAIL_ROUTES.BRANCHES}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#027A36] hover:bg-[#025625] px-5 py-2.5 text-sm font-bold text-white transition"
              >
                <span>ดูสาขาทั้งหมด</span>
                <IconChevronRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F2FAF5] border border-[#04A148]/25 px-5 py-2.5 text-sm font-bold text-[#027A36] transition"
              >
                <IconPhone className="w-4 h-4" />
                <span>ติดต่อ Call Center</span>
              </a>
            </div>
          </div>

          {/* Right: Editorial Service Pillars (Numbered Rows, Clean Typographic Separation) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DCEAE1] border-t border-b border-[#DCEAE1]">
              {TUENJAI_COMPANY_INFO.servicePillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6"
                >
                  <span className="font-mono text-2xl sm:text-3xl font-black text-[#04A148]/45 leading-none shrink-0 sm:w-12">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-extrabold text-[#0C2918]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4A6254] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 rounded-2xl bg-[#F2F9F4] border border-dashed border-[#04A148]/25 px-4 py-3 text-xs text-[#3E584A] leading-relaxed">
              {TUENJAI_COMPANY_INFO.aboutPlaceholderNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
