/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { PromoItem } from '@/data/memberCatalog';
import { IconCheck, IconChevronRight, IconClose } from '@/components/ui/Icons';
import {
  fetchPublicPromotions,
  mapCmsPromotionToMiniApp,
} from '@/services/cmsApi';
import { getApiBaseUrl } from '@/services/apiClient';

interface PromoSectionProps {
  selectedPromo: PromoItem | null;
  onSelectPromo: (promo: PromoItem | null) => void;
  showAllPromos: boolean;
  onToggleShowAll: (open: boolean) => void;
}

export default function PromoSection({
  selectedPromo,
  onSelectPromo,
  showAllPromos,
  onToggleShowAll,
}: PromoSectionProps) {
  const [promoItems, setPromoItems] = useState<PromoItem[]>([]);
  const [isLoadingCms, setIsLoadingCms] = useState<boolean>(() => Boolean(getApiBaseUrl()));

  useEffect(() => {
    if (!getApiBaseUrl()) return;
    const controller = new AbortController();
    void fetchPublicPromotions('MINIAPP', controller.signal)
      .then((items) => {
        if (!controller.signal.aborted) {
          setPromoItems(items.map(mapCmsPromotionToMiniApp));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCms(false);
        }
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (!selectedPromo && !showAllPromos) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPromo) {
          onSelectPromo(null);
        } else {
          onToggleShowAll(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPromo, showAllPromos, onSelectPromo, onToggleShowAll]);

  return (
    <section aria-label="โปรโมชั่นและสิทธิพิเศษ" className="w-full mt-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-2.5 px-0.5">
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
          <h3 className="text-[13px] font-extrabold text-[#0C2918]">
            โปรโมชั่นและสิทธิพิเศษ
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onToggleShowAll(true)}
          className="inline-flex items-center gap-0.5 text-xs font-bold text-[#027A36] hover:text-[#025625] transition"
        >
          <span>ดูทั้งหมด</span>
          <IconChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Image-only horizontal swipe carousel (or exact-height skeleton while fetching CMS) */}
      {isLoadingCms ? (
        <div
          aria-label="กำลังโหลดโปรโมชั่น"
          aria-busy="true"
          className="-mx-4 px-4 flex gap-3 overflow-x-hidden pb-1"
        >
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="w-[86%] shrink-0 overflow-hidden rounded-[20px] tj-surface-shadow border border-[#04A148]/12 bg-white"
            >
              <div className="block w-full aspect-[640/340] tj-skeleton" />
            </div>
          ))}
        </div>
      ) : promoItems.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[#04A148]/25 bg-white/80 py-7 px-4 text-center">
          <p className="text-xs font-bold text-[#1E3B2B]">ยังไม่มีโปรโมชั่นในขณะนี้</p>
          <p className="text-[11px] text-gray-500 mt-0.5">
            ติดตามโปรโมชั่นพิเศษสำหรับสมาชิกได้เร็วๆ นี้
          </p>
        </div>
      ) : (
        <div className="-mx-4 px-4 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1">
          {promoItems.map((promo) => (
            <button
              key={promo.id}
              type="button"
              onClick={() => onSelectPromo(promo)}
              aria-label={`ดูรายละเอียดโปรโมชั่น ${promo.title}`}
              className="w-[86%] shrink-0 snap-center overflow-hidden rounded-[20px] tj-surface-shadow border border-[#04A148]/12 bg-white active:scale-[0.98] transition focus-visible:outline-2"
            >
              <img
                src={promo.image}
                alt={promo.title}
                className="block w-full aspect-[640/340] object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* All Promotions Full List Modal (Fixed Header + Scrollable Body + Fixed Footer) */}
      {showAllPromos && !selectedPromo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="โปรโมชั่นและสิทธิพิเศษทั้งหมด"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/75 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
          onClick={() => onToggleShowAll(false)}
        >
          <div
            className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white">
              <h3 className="text-sm font-extrabold text-[#0C2918]">
                โปรโมชั่นและสิทธิพิเศษทั้งหมด ({promoItems.length})
              </h3>
              <button
                type="button"
                onClick={() => onToggleShowAll(false)}
                aria-label="ปิดหน้าต่าง"
                className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 transition"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-3">
              {promoItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#04A148]/25 bg-[#F7FBF8] py-10 px-4 text-center">
                  <p className="text-xs font-bold text-[#1E3B2B]">ยังไม่มีโปรโมชั่นในขณะนี้</p>
                </div>
              ) : (
                promoItems.map((promo) => (
                  <button
                    key={promo.id}
                    type="button"
                    onClick={() => onSelectPromo(promo)}
                    className="block w-full overflow-hidden rounded-[20px] border border-[#04A148]/15 tj-surface-shadow active:scale-[0.99] transition"
                  >
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="block w-full aspect-[640/340] object-cover"
                    />
                  </button>
                ))
              )}
            </div>

            {/* Fixed Footer */}
            <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white">
              <button
                type="button"
                onClick={() => onToggleShowAll(false)}
                className="w-full rounded-xl bg-[#EDF5F0] py-3 text-xs font-bold text-[#0C2918] hover:bg-[#DFECE4] transition"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Promotion Detail Modal (Fixed Header + Scrollable Body + Fixed Footer) */}
      {selectedPromo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPromo.title}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/80 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
          onClick={() => onSelectPromo(null)}
        >
          <div
            className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed Top Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-white">
              <h4 className="text-sm font-extrabold text-[#0C2918] truncate pr-3">
                รายละเอียดโปรโมชั่น
              </h4>
              <button
                type="button"
                onClick={() => onSelectPromo(null)}
                aria-label="ปิดรายละเอียดโปรโมชั่น"
                className="shrink-0 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 transition"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
              <div className="overflow-hidden rounded-[18px] tj-surface-shadow border border-[#04A148]/12 bg-white">
                <img
                  src={selectedPromo.image}
                  alt={selectedPromo.title}
                  className="block w-full aspect-[640/340] object-cover"
                />
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#C81622]">
                    {selectedPromo.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-[#027A36]">
                    {selectedPromo.period}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-extrabold text-[#0C2918] leading-snug">
                    {selectedPromo.title}
                  </h4>
                  {selectedPromo.description.trim().length > 0 && (
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                      {selectedPromo.description}
                    </p>
                  )}
                </div>

                {selectedPromo.highlights.length > 0 && (
                  <div className="rounded-2xl bg-[#F4FBF6] border border-[#04A148]/15 p-3.5 space-y-2">
                    <p className="text-xs font-bold text-[#0C2918]">เงื่อนไขและรายละเอียด</p>
                    <ul className="space-y-1.5">
                      {selectedPromo.highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#1D3B29]">
                          <IconCheck className="w-3.5 h-3.5 text-[#04A148] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Fixed Bottom Footer */}
            <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white">
              <button
                type="button"
                onClick={() => onSelectPromo(null)}
                className="w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3 text-sm font-bold text-white transition"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
