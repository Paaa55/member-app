/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { COUPON_ITEMS, CouponItem } from '@/data/memberCatalog';
import { IconChevronRight } from '@/components/ui/Icons';
import { fetchPublicCoupons, mapCmsCouponToMiniApp } from '@/services/cmsApi';
import { getApiBaseUrl } from '@/services/apiClient';

interface CouponSectionProps {
  onSelectCoupon: (coupon: CouponItem) => void;
  onViewAllCoupons?: () => void;
  showHeader?: boolean;
  onLoadedCount?: (count: number) => void;
}

export default function CouponSection({
  onSelectCoupon,
  onViewAllCoupons,
  showHeader = true,
  onLoadedCount,
}: CouponSectionProps) {
  const [couponItems, setCouponItems] = useState<CouponItem[]>(COUPON_ITEMS);
  const [isLoadingCms, setIsLoadingCms] = useState<boolean>(() => Boolean(getApiBaseUrl()));

  useEffect(() => {
    if (!getApiBaseUrl()) {
      onLoadedCount?.(COUPON_ITEMS.length);
      return;
    }
    const controller = new AbortController();
    void fetchPublicCoupons(controller.signal)
      .then((items) => {
        if (!controller.signal.aborted) {
          if (items.length > 0) {
            const mapped = items.map(mapCmsCouponToMiniApp);
            setCouponItems(mapped);
            onLoadedCount?.(mapped.length);
          } else {
            onLoadedCount?.(COUPON_ITEMS.length);
          }
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCms(false);
        }
      });
    return () => controller.abort();
  }, [onLoadedCount]);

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
      {isLoadingCms ? (
        <div aria-label="กำลังโหลดคูปองส่วนลด" aria-busy="true" className="space-y-2.5">
          {COUPON_ITEMS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="block w-full overflow-hidden rounded-[20px] tj-surface-shadow bg-white"
            >
              <div className="block w-full aspect-[640/240] tj-skeleton" />
            </div>
          ))}
        </div>
      ) : (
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
      )}
    </section>
  );
}
