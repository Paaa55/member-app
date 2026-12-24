/* eslint-disable @next/next/no-img-element */
'use client';

import { CouponItem } from '@/data/memberCatalog';
import { IconChevronRight } from '@/components/ui/Icons';

interface CouponSectionProps {
  coupons?: CouponItem[];
  isLoading?: boolean;
  onSelectCoupon: (coupon: CouponItem) => void;
  onViewAllCoupons?: () => void;
  showHeader?: boolean;
  maxItems?: number;
}

export default function CouponSection({
  coupons = [],
  isLoading = false,
  onSelectCoupon,
  onViewAllCoupons,
  showHeader = true,
  maxItems,
}: CouponSectionProps) {
  const visibleCoupons =
    maxItems !== undefined && maxItems > 0 ? coupons.slice(0, maxItems) : coupons;
  return (
    <section aria-label="คูปอง" className="w-full mt-4">
      {showHeader && (
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-1 rounded-full bg-[#E61E2A]" aria-hidden="true" />
            <h3 className="text-[13px] font-extrabold text-[#0C2918]">
              คูปองส่วนลด
            </h3>
          </div>

          {onViewAllCoupons && (
            <button
              type="button"
              onClick={onViewAllCoupons}
              className="inline-flex items-center gap-0.5 text-xs font-bold text-[#027A36] hover:text-[#025625] transition"
            >
              <span>ดูทั้งหมด</span>
              <IconChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Visual Coupon Cards — exact-height skeleton while fetching CMS */}
      {isLoading ? (
        <div aria-label="กำลังโหลดคูปองส่วนลด" aria-busy="true" className="space-y-2.5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="block w-full overflow-hidden rounded-[20px] tj-surface-shadow bg-white"
            >
              <div className="block w-full aspect-[640/240] tj-skeleton" />
            </div>
          ))}
        </div>
      ) : visibleCoupons.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[#04A148]/25 bg-white/80 py-7 px-4 text-center">
          <p className="text-xs font-bold text-[#1E3B2B]">ยังไม่มีคูปองส่วนลดในขณะนี้</p>
          <p className="text-[11px] text-gray-500 mt-0.5">
            คูปองสิทธิพิเศษสำหรับสมาชิกจะแสดงที่นี่เมื่อเปิดใช้งาน
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleCoupons.map((coupon) => (
            <button
              key={coupon.id}
              type="button"
              onClick={() => onSelectCoupon(coupon)}
              aria-label={`เปิดคูปอง ${coupon.title}`}
              className="block w-full overflow-hidden rounded-[20px] tj-surface-shadow active:scale-[0.985] transition text-left"
            >
              {coupon.image ? (
                <img
                  src={coupon.image}
                  alt={coupon.title}
                  className="block w-full aspect-[640/240] object-cover"
                />
              ) : (
                <div className="w-full aspect-[640/240] bg-gradient-to-br from-[#04A148] via-[#027A36] to-[#06321B] p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FFF08A] px-2.5 py-0.5 text-[10px] font-black text-[#062E18]">
                      {coupon.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-100">{coupon.exp}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold leading-snug line-clamp-1">{coupon.title}</h4>
                    <p className="text-[11px] text-emerald-100/90 mt-0.5 line-clamp-1">{coupon.desc}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/15">
                    <span className="font-mono font-bold tracking-wider">{coupon.code}</span>
                    <span className="font-bold text-[#FFF08A]">แตะเพื่อสแกน →</span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
