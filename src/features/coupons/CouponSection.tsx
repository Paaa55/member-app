/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { COUPON_ITEMS, CouponItem } from '@/data/memberCatalog';
import { IconChevronRight } from '@/components/ui/Icons';
import { fetchPublicCoupons, mapCmsCouponToMiniApp } from '@/services/cmsApi';

interface CouponSectionProps {
  onSelectCoupon: (coupon: CouponItem) => void;
  onViewAllCoupons?: () => void;
  showHeader?: boolean;
}

export default function CouponSection({
  onSelectCoupon,
  onViewAllCoupons,
  showHeader = true,
}: CouponSectionProps) {
  const [couponItems, setCouponItems] = useState<CouponItem[]>(COUPON_ITEMS);

  useEffect(() => {
    const controller = new AbortController();
    void fetchPublicCoupons(controller.signal).then((items) => {
      if (!controller.signal.aborted && items.length > 0) {
        setCouponItems(items.map(mapCmsCouponToMiniApp));
      }
    });
    return () => controller.abort();
  }, []);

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

      {/* Visual Coupon Cards — Tap any coupon to open fullscreen image + barcode */}
      <div className="space-y-2.5">
        {couponItems.map((coupon) => (
          <button
            key={coupon.id}
            type="button"
            onClick={() => onSelectCoupon(coupon)}
            aria-label={`เปิดคูปอง ${coupon.title}`}
            className="block w-full overflow-hidden rounded-[20px] tj-surface-shadow active:scale-[0.985] transition"
          >
            <img
              src={coupon.image}
              alt={coupon.title}
              className="block w-full aspect-[640/240] object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
