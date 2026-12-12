import Link from 'next/link';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { IconCrown, IconPin, IconShield, IconShoppingBag } from '@/components/ui/Icons';

const BRAND_PILLARS = [
  {
    id: 'branches',
    metric: `${TUENJAI_COMPANY_INFO.branchCount}+`,
    label: 'สาขาครอบคลุมภาคใต้',
    desc: `พร้อมดูแลใกล้บ้านคุณใน ${TUENJAI_COMPANY_INFO.provinces.length} จังหวัดภาคใต้`,
    icon: 'branch' as const,
    href: RETAIL_ROUTES.BRANCHES,
  },
  {
    id: 'points',
    metric: '25฿ = 1',
    label: 'แต้มสมาชิก TJ Member',
    desc: 'สะสมคะแนนง่ายทุกบิล แลกคูปองและสิทธิพิเศษวันเกิด',
    icon: 'member' as const,
    href: MINIAPP_ROUTES.ENTRY,
    isMiniApp: true,
  },
  {
    id: 'catalog',
    metric: '฿20+',
    label: 'สินค้าครบดี หลากหลายราคา',
    desc: 'ของใช้จำเป็น เครื่องครัว จัดเก็บ และโปรโมชั่นสุดคุ้มทุกวัน',
    icon: 'catalog' as const,
    href: RETAIL_ROUTES.PRODUCTS,
  },
  {
    id: 'trust',
    metric: '100%',
    label: 'ครบดี ถูกดี คู่ชุมชน',
    desc: 'บริการเป็นกันเอง พร้อม Call Center คอยช่วยเหลือทุกวัน',
    icon: 'trust' as const,
    href: RETAIL_ROUTES.PROMOTIONS,
  },
];

export default function BrandValueStrip() {
  return (
    <section
      aria-label="ความคุ้มค่าและมาตรฐานบริการเตือนใจพาณิชย์"
      className="bg-gradient-to-b from-[#F4FAF6] to-[#EAF5EE] border-t border-[#DDECE2] py-10 sm:py-12 tj-scroll-reveal"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="inline-flex items-center rounded-full bg-white border border-[#D4E8DC] px-3 py-0.5 text-[11px] font-extrabold text-[#027A36] shadow-2xs">
            TUENJAI PANIT GROUP
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C2918] tracking-tight">
            ครบดี ถูกดี คู่ชุมชนภาคใต้ในทุกวันของคุณ
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_PILLARS.map((pillar) => {
            const inner = (
              <div className="h-full rounded-2xl border border-[#DCEAE1] bg-white p-5 shadow-[0_4px_16px_rgba(12,41,24,0.04)] hover:border-[#04A148]/50 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(4,161,72,0.1)] transition flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36]">
                    {pillar.icon === 'branch' && <IconPin className="w-5 h-5" />}
                    {pillar.icon === 'member' && <IconCrown className="w-5 h-5 text-[#CA8A04]" />}
                    {pillar.icon === 'catalog' && <IconShoppingBag className="w-5 h-5" />}
                    {pillar.icon === 'trust' && <IconShield className="w-5 h-5" />}
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-[#027A36] tabular-nums tracking-tight">
                    {pillar.metric}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0C2918]">{pillar.label}</h3>
                  <p className="mt-1 text-xs text-[#556C5F] leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            );

            return pillar.isMiniApp ? (
              <a key={pillar.id} href={pillar.href} className="block">
                {inner}
              </a>
            ) : (
              <Link key={pillar.id} href={pillar.href} className="block">
                {inner}
              </Link>
            );
          })}
        </div>

        <p className="text-center text-[11px] text-[#5C7366]">
          *ภาพแคมเปญ สินค้า และราคาที่แสดงบนเว็บไซต์เป็นข้อมูลตัวอย่าง (DEMO) ยังไม่เปิดจำหน่ายออนไลน์ — เลือกซื้อสินค้าจริงได้ที่สาขาเตือนใจทุกสาขา
        </p>
      </div>
    </section>
  );
}
