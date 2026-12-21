'use client';

import { CouponItem } from '@/data/memberCatalog';
import CouponSection from './CouponSection';

interface CouponsTabProps {
  coupons: CouponItem[];
  isLoading: boolean;
  onSelectCoupon: (coupon: CouponItem) => void;
}

export default function CouponsTab({
  coupons,
  isLoading,
  onSelectCoupon,
}: CouponsTabProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-0.5">
        <div>
          <h2 className="text-base font-extrabold text-[#0C2918]">คูปองของฉัน</h2>
          <p className="text-xs text-gray-500">แตะที่คูปองเพื่อเปิดภาพพร้อมบาร์โค้ดสแกน</p>
        </div>
        {isLoading ? (
          <span className="h-6 w-12 rounded-full tj-skeleton" aria-hidden="true" />
        ) : (
          <span className="rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-3 py-1 text-xs font-extrabold text-[#C81622]">
            {coupons.length} ใบ
          </span>
        )}
      </div>

      <CouponSection
        coupons={coupons}
        isLoading={isLoading}
        onSelectCoupon={onSelectCoupon}
        showHeader={false}
      />
    </div>
  );
}
