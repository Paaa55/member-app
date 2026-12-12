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

const MEMBER_BENEFITS = [
  {
    icon: IconCoins,
    title: 'สะสมคะแนนทุกยอดช้อป',
    description: 'ช้อปครบ 25 บาท รับ 1 แต้ม พร้อมกิจกรรมคูณแต้มพิเศษสำหรับสมาชิก',
  },
  {
    icon: IconTicket,
    title: 'คูปองส่วนลดและโปรสมาชิก',
    description: 'กดเปิดบาร์โค้ดคูปองส่วนลดและดีลเฉพาะสมาชิกใช้งานได้ทันทีที่หน้าเคาน์เตอร์',
  },
  {
    icon: IconGift,
    title: 'ของขวัญพิเศษในเดือนเกิด',
    description: 'รับสิทธิพิเศษและคูปองฉลองเดือนเกิดเมื่อระบุวันเกิดในข้อมูลสมาชิก',
  },
  {
    icon: IconBarcode,
    title: 'บัตรดิจิทัลสแกนได้ทุกสาขา',
    description: 'ไม่ต้องพกบัตรแข็ง เปิดบาร์โค้ดสมาชิกผ่าน LINE MINI App ได้สะดวกรวดเร็ว',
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
      className="bg-[#08381E] text-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Benefits & CTA to /miniapp */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FFF08A]">
                <IconCrown className="w-4 h-4" />
                <span>TJ Member · สมาชิกเตือนใจพาณิชย์</span>
              </p>

              <h2
                id="home-member-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug"
              >
                ช้อปคุ้มกว่าทุกวัน ด้วยบัตรสมาชิกดิจิทัล TJ Member
              </h2>

              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                สมัครฟรีผ่าน LINE MINI App เพื่อเปิดใช้งานบัตรสมาชิก สะสมคะแนน รับคูปองส่วนลด
                และดูใบเสร็จย้อนหลังได้ในที่เดียว
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {MEMBER_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-3 rounded-2xl bg-white/8 border border-white/12 p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#04A148] text-white">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">
                        {benefit.title}
                      </h3>
                      <p className="text-xs text-emerald-100/80 mt-1 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={MINIAPP_ROUTES.ENTRY}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF08A] hover:bg-[#FDE047] active:scale-[0.98] px-7 py-3.5 text-sm sm:text-[15px] font-extrabold text-[#062E18] shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition"
              >
                <IconCrown className="w-4 h-4" />
                <span>เข้าใช้งาน TJ Member</span>
                <IconChevronRight className="w-4 h-4" />
              </a>
              <span className="text-xs text-emerald-200/80">
                รองรับทั้ง LINE MINI App บนมือถือ และเบราว์เซอร์บนคอมพิวเตอร์
              </span>
            </div>
          </div>

          {/* Right: Realistic Digital Member Card Preview (Reusing Authentic Card Styling) */}
          <div className="lg:col-span-5">
            <div className="max-w-md mx-auto">
              <div
                aria-hidden="true"
                className="mx-5 -mb-3 h-5 rounded-t-2xl bg-white/15 border-t border-x border-white/20"
              />
              <div className="relative overflow-hidden rounded-[24px] border border-white/25 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.45)]">
                <TuenjaiCardBackground />

                <div className="relative p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <TuenjaiLogo
                        variant="icon"
                        className="h-11 w-11 shrink-0 rounded-xl ring-2 ring-white/85"
                      />
                      <div className="min-w-0">
                        <p className="text-base font-extrabold text-white truncate">
                          เตือนใจ Member
                        </p>
                        <p className="text-xs text-emerald-100/90 truncate">
                          Digital Membership Card
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/60 border border-[#FFF08A]/55 px-3 py-1 text-[11px] font-extrabold text-[#FFF7C2]">
                      <IconCrown className="w-3.5 h-3.5 text-[#FFF08A]" />
                      <span>สมาชิกฟรี</span>
                    </span>
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#013A18]/35 border border-white/15 px-4 py-3 flex items-center justify-between gap-3 backdrop-blur-sm">
                    <div>
                      <span className="block text-[11px] text-emerald-100/85">
                        อัตราการสะสมคะแนน
                      </span>
                      <span className="block text-sm font-extrabold text-white mt-0.5">
                        25 บาท = 1 แต้ม
                      </span>
                    </div>
                    <div className="text-right pl-4 border-l border-white/15">
                      <span className="block text-[11px] text-emerald-100/85">
                        คูปองและสิทธิพิเศษ
                      </span>
                      <span className="block text-sm font-black text-[#FFF08A] mt-0.5">
                        ใช้ได้ทุกสาขา
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-white px-4 py-3 flex items-center justify-between gap-3 shadow-sm">
                    <SampleBarcodeBars />
                    <span className="shrink-0 rounded-full bg-[#E9F7EF] px-3 py-1 text-[11px] font-extrabold text-[#027A36]">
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
