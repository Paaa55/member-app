import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconBarcode,
  IconChevronRight,
  IconCoins,
  IconCrown,
  IconGift,
  IconTicket,
} from '@/components/ui/Icons';
import { MINIAPP_ROUTES } from '@/lib/routes';

const EXCLUSIVE_OFFERS = [
  {
    icon: IconCoins,
    badge: 'สะสมแต้ม',
    title: '25 บาท = 1 แต้ม',
    description: 'สะสมคะแนนทุกยอดช้อป พร้อมโปรโมชั่นวันศุกร์แต้ม x2',
  },
  {
    icon: IconTicket,
    badge: 'คูปองสมาชิก',
    title: 'คูปองส่วนลดหน้าร้าน',
    description: 'เปิดบาร์โค้ดคูปองใช้สิทธิ์ที่เคาน์เตอร์ได้ทุกสาขา',
  },
  {
    icon: IconGift,
    badge: 'เดือนเกิด',
    title: 'ของขวัญพิเศษเดือนเกิด',
    description: 'รับคูปองส่วนลดและเครื่องดื่มพิเศษในเดือนเกิดของคุณ',
  },
  {
    icon: IconBarcode,
    badge: 'สแกนสะดวก',
    title: 'บัตรดิจิทัลบน LINE',
    description: 'ไม่ต้องพกบัตรแข็ง เช็กคะแนนและใบเสร็จย้อนหลังได้ทันที',
  },
];

function SampleBarcodeBars() {
  return (
    <svg
      viewBox="0 0 220 34"
      aria-hidden="true"
      className="h-7 w-40 shrink-0 text-[#0C2918]"
      fill="currentColor"
    >
      <rect x="0" y="0" width="3.5" height="34" rx="0.8" />
      <rect x="7" y="0" width="2" height="34" rx="0.5" />
      <rect x="12" y="0" width="5" height="34" rx="0.8" />
      <rect x="21" y="0" width="2.5" height="34" rx="0.5" />
      <rect x="27" y="0" width="2" height="34" rx="0.5" />
      <rect x="33" y="0" width="6" height="34" rx="0.8" />
      <rect x="43" y="0" width="2.5" height="34" rx="0.5" />
      <rect x="49" y="0" width="4" height="34" rx="0.8" />
      <rect x="57" y="0" width="2" height="34" rx="0.5" />
      <rect x="63" y="0" width="5" height="34" rx="0.8" />
      <rect x="72" y="0" width="2.5" height="34" rx="0.5" />
      <rect x="78" y="0" width="4.5" height="34" rx="0.8" />
      <rect x="87" y="0" width="2" height="34" rx="0.5" />
      <rect x="93" y="0" width="3" height="34" rx="0.8" />
      <rect x="100" y="0" width="5.5" height="34" rx="0.8" />
      <rect x="110" y="0" width="2" height="34" rx="0.5" />
      <rect x="116" y="0" width="4" height="34" rx="0.8" />
      <rect x="124" y="0" width="2.5" height="34" rx="0.5" />
      <rect x="130" y="0" width="5" height="34" rx="0.8" />
      <rect x="139" y="0" width="2" height="34" rx="0.5" />
      <rect x="145" y="0" width="3.5" height="34" rx="0.8" />
      <rect x="152" y="0" width="6" height="34" rx="0.8" />
      <rect x="162" y="0" width="2.5" height="34" rx="0.5" />
      <rect x="168" y="0" width="2" height="34" rx="0.5" />
      <rect x="174" y="0" width="5" height="34" rx="0.8" />
      <rect x="183" y="0" width="2.5" height="34" rx="0.5" />
      <rect x="189" y="0" width="4" height="34" rx="0.8" />
      <rect x="197" y="0" width="2" height="34" rx="0.5" />
      <rect x="203" y="0" width="5.5" height="34" rx="0.8" />
      <rect x="213" y="0" width="3" height="34" rx="0.8" />
    </svg>
  );
}

export default function MemberPromoSection() {
  return (
    <section
      aria-labelledby="home-member-heading"
      className="bg-[#063B1F] text-white py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Exclusive Member Offers + Direct CTA to /miniapp */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 rounded bg-white/12 px-2.5 py-1 text-[11px] font-extrabold text-[#FFF08A]">
                <IconCrown className="w-3.5 h-3.5" />
                <span>TJ MEMBER EXCLUSIVE OFFERS</span>
              </p>

              <h2
                id="home-member-heading"
                className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug"
              >
                สิทธิพิเศษเฉพาะสมาชิก TJ Member คุ้มกว่าทุกยอดช้อป
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXCLUSIVE_OFFERS.map((offer) => {
                const Icon = offer.icon;
                return (
                  <div
                    key={offer.title}
                    className="flex items-start gap-3 rounded-xl bg-white/8 border border-white/12 p-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#04A148] text-white">
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#FFF08A]">
                        {offer.badge}
                      </span>
                      <h3 className="text-sm font-extrabold text-white leading-snug">
                        {offer.title}
                      </h3>
                      <p className="text-xs text-emerald-100/80 mt-0.5 leading-relaxed">
                        {offer.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={MINIAPP_ROUTES.ENTRY}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFF08A] hover:bg-[#FDE047] active:scale-[0.98] px-6 py-3 text-sm font-extrabold text-[#062E18] shadow-sm transition"
              >
                <IconCrown className="w-4 h-4" />
                <span>เข้าสู่ TJ Member</span>
                <IconChevronRight className="w-4 h-4" />
              </a>
              <span className="text-xs text-emerald-200/80">
                เปิดใช้งานผ่าน LINE MINI App และเบราว์เซอร์ได้ทันที
              </span>
            </div>
          </div>

          {/* Right: Digital Member Card Preview */}
          <div className="lg:col-span-5">
            <div className="max-w-md mx-auto">
              <div className="relative overflow-hidden rounded-2xl border border-white/25 shadow-[0_20px_44px_-16px_rgba(0,0,0,0.45)]">
                <TuenjaiCardBackground />

                <div className="relative p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <TuenjaiLogo
                        variant="icon"
                        className="h-10 w-10 shrink-0 rounded-lg ring-2 ring-white/85"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-white truncate">
                          เตือนใจ Member
                        </p>
                        <p className="text-[11px] text-emerald-100/90 truncate">
                          Digital Membership Card
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/60 border border-[#FFF08A]/55 px-2.5 py-1 text-[10px] font-extrabold text-[#FFF7C2]">
                      <IconCrown className="w-3 h-3 text-[#FFF08A]" />
                      <span>สมาชิกฟรี</span>
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl bg-[#013A18]/35 border border-white/15 px-3.5 py-2.5 flex items-center justify-between gap-3 backdrop-blur-sm">
                    <div>
                      <span className="block text-[10px] text-emerald-100/85">
                        สะสมคะแนนทุกยอดช้อป
                      </span>
                      <span className="block text-xs font-extrabold text-white mt-0.5">
                        25 บาท = 1 แต้ม
                      </span>
                    </div>
                    <div className="text-right pl-3 border-l border-white/15">
                      <span className="block text-[10px] text-emerald-100/85">
                        คูปองส่วนลด
                      </span>
                      <span className="block text-xs font-black text-[#FFF08A] mt-0.5">
                        ใช้ได้ทุกสาขา
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 rounded-xl bg-white px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <SampleBarcodeBars />
                    <span className="shrink-0 rounded bg-[#E9F7EF] px-2.5 py-1 text-[10px] font-extrabold text-[#027A36]">
                      สแกนหน้าร้าน
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
