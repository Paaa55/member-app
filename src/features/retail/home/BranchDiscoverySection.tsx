import Link from 'next/link';
import { DEMO_BRANCHES } from '@/data/demoBranches';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { RETAIL_ROUTES } from '@/lib/routes';
import {
  IconChevronRight,
  IconClock,
  IconLocate,
  IconMap,
  IconPin,
} from '@/components/ui/Icons';

const SAMPLE_HIGHLIGHT_BRANCHES = [
  DEMO_BRANCHES[0], // สาขาในลึก สุราษฎร์ธานี
  DEMO_BRANCHES[11], // สาขาศรีธรรมโศก นครศรีธรรมราช
  DEMO_BRANCHES[16], // สาขาแยกปฐมพร ชุมพร
  DEMO_BRANCHES[30], // สาขาเมืองกระบี่
].filter(Boolean);

export default function BranchDiscoverySection() {
  return (
    <section
      aria-labelledby="home-branches-heading"
      className="bg-white py-10 sm:py-12 border-t border-[#E7EFEA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Branch Discovery Narrative & Province Coverage */}
          <div className="lg:col-span-5 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#027A36]">
              <span className="h-1.5 w-5 rounded-full bg-[#04A148]" aria-hidden="true" />
              <span>ค้นหาสาขาเตือนใจ</span>
            </p>

            <h2
              id="home-branches-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight leading-snug"
            >
              ใกล้บ้านคุณเสมอ {TUENJAI_COMPANY_INFO.branchCount} สาขา ทั่วภาคใต้
            </h2>

            <p className="text-sm sm:text-base text-[#4A6254] leading-relaxed">
              ค้นหาร้านเตือนใจที่ใกล้ตำแหน่งปัจจุบันของคุณ พร้อมตรวจสอบเวลาเปิด-ปิด
              เบอร์ติดต่อ และเปิดเส้นทางนำทางได้ทันทีผ่านระบบแผนที่ Mapbox
            </p>

            {/* Real Southern Thailand Provinces Covered */}
            <div>
              <p className="text-xs font-bold text-[#0C2918] mb-2.5">
                พื้นที่ให้บริการ ({TUENJAI_COMPANY_INFO.provinces.length} จังหวัด)
              </p>
              <div className="flex flex-wrap gap-2">
                {TUENJAI_COMPANY_INFO.provinces.map((province) => (
                  <span
                    key={province}
                    className="inline-flex items-center rounded-full bg-[#F2F9F4] border border-[#D4E6DB] px-3 py-1 text-xs font-semibold text-[#183B28]"
                  >
                    {province}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={RETAIL_ROUTES.BRANCHES}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] px-6 py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(2,122,54,0.22)] transition"
              >
                <IconLocate className="w-4 h-4" />
                <span>ค้นหาสาขาใกล้ฉัน</span>
                <IconChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Interactive-Style Map Preview + Real Branch Highlights */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#D4E6DB] bg-[#F5FAF7]">
              {/* Stylized Map Coverage Preview Canvas (Lightweight, no Mapbox JS loaded on `/`) */}
              <div className="relative h-56 sm:h-64 bg-[#E6F4EC] overflow-hidden border-b border-[#D4E6DB]">
                <svg
                  viewBox="0 0 720 280"
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  preserveAspectRatio="xMidYMid slice"
                >
                  {/* Subtle map grid */}
                  <g stroke="#04A148" strokeOpacity="0.12" strokeWidth="1.5">
                    <path d="M0 70 H720 M0 140 H720 M0 210 H720 M120 0 V280 M240 0 V280 M360 0 V280 M480 0 V280 M600 0 V280" />
                  </g>
                  {/* Stylized Southern Highway Curves */}
                  <path
                    d="M60 250 Q190 190 310 155 T640 45"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M60 250 Q190 190 310 155 T640 45"
                    fill="none"
                    stroke="#04A148"
                    strokeWidth="3.5"
                    strokeDasharray="8 7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M210 265 Q340 205 465 180 T670 120"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  {/* Branch pins */}
                  {[
                    { cx: 145, cy: 208, active: false },
                    { cx: 245, cy: 174, active: false },
                    { cx: 365, cy: 138, active: true },
                    { cx: 470, cy: 175, active: false },
                    { cx: 515, cy: 96, active: false },
                    { cx: 595, cy: 68, active: false },
                  ].map((pin, i) => (
                    <g key={i} transform={`translate(${pin.cx}, ${pin.cy})`}>
                      {pin.active && (
                        <circle r="26" fill="#04A148" fillOpacity="0.18" />
                      )}
                      <circle
                        r={pin.active ? 13 : 9}
                        fill={pin.active ? '#025625' : '#04A148'}
                        stroke={pin.active ? '#FFF08A' : '#FFFFFF'}
                        strokeWidth={pin.active ? 3.5 : 2.5}
                      />
                    </g>
                  ))}
                </svg>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-[#0C2918] shadow-sm border border-[#04A148]/20">
                  <IconMap className="w-4 h-4 text-[#027A36]" />
                  <span>แผนที่สาขาแบบอินเทอร์แอกทีฟ (Mapbox)</span>
                </div>

                {/* Bottom Right Launch Map CTA */}
                <Link
                  href={RETAIL_ROUTES.BRANCHES}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#0C2918] hover:bg-[#025625] px-4 py-2 text-xs font-bold text-white shadow-md transition"
                >
                  <IconPin className="w-3.5 h-3.5 text-[#FFF08A]" />
                  <span>เปิดแผนที่เต็มหน้าจอ</span>
                </Link>
              </div>

              {/* Sample Real Branches Preview List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#DDEBE2]">
                {SAMPLE_HIGHLIGHT_BRANCHES.slice(0, 2).map((branch) => (
                  <Link
                    key={branch.id}
                    href={RETAIL_ROUTES.BRANCHES}
                    className="group p-5 hover:bg-white transition flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-mono font-extrabold text-[#027A36]">
                        {branch.branchCode}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0C2918] group-hover:text-[#027A36] mt-0.5 leading-snug">
                        {branch.name}
                      </h3>
                      <p className="text-xs text-[#4A6254] mt-1 line-clamp-2 leading-relaxed">
                        {branch.address}
                      </p>
                    </div>
                    {branch.openingHours && (
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#027A36] pt-1">
                        <IconClock className="w-3.5 h-3.5 shrink-0" />
                        <span>{branch.openingHours}</span>
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
