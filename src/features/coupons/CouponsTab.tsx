'use client';

import { useState } from 'react';
import { CouponItem } from '@/data/memberCatalog';
import CouponSection from './CouponSection';

interface CouponsTabProps {
  onSelectCoupon: (coupon: CouponItem) => void;
}

export default function CouponsTab({ onSelectCoupon }: CouponsTabProps) {
  const [couponCount, setCouponCount] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-0.5">
        <div>
          <h2 className="text-base font-extrabold text-[#0C2918]">คูปองของฉัน</h2>
          <p className="text-xs text-gray-500">แตะที่คูปองเพื่อเปิดภาพพร้อมบาร์โค้ดสแกน</p>
        </div>
        {couponCount === null ? (
          <span className="h-6 w-12 rounded-full tj-skeleton" aria-hidden="true" />
        ) : (
          <span className="rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-3 py-1 text-xs font-extrabold text-[#C81622]">
            {couponCount} ใบ
          </span>
        )}
      </div>

      <CouponSection
        onSelectCoupon={onSelectCoupon}
        showHeader={false}
        onLoadedCount={setCouponCount}
      />
    </div>
  );
}
