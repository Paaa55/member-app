/* eslint-disable @next/next/no-img-element */
import { calculateDiscountPercent, Product } from '@/types/retail';

interface ProductCardProps {
  product: Product;
  showRankBadge?: boolean;
  variant?: 'default' | 'deal';
}

export default function ProductCard({
  product,
  showRankBadge = false,
  variant = 'default',
}: ProductCardProps) {
  const discountPercent = calculateDiscountPercent(
    product.originalPrice,
    product.promoPrice,
  );
  const displayPrice = product.promoPrice ?? product.price;
  const hasPromoPrice =
    typeof product.originalPrice === 'number' &&
    typeof product.promoPrice === 'number' &&
    product.promoPrice < product.originalPrice;

  return (
    <article
      className={`group flex flex-col bg-white border transition overflow-hidden rounded-xl ${
        variant === 'deal'
          ? 'border-[#F3D1D4] hover:border-[#E61E2A]/60 hover:shadow-[0_10px_26px_-12px_rgba(230,30,42,0.22)]'
          : 'border-[#E2E9E4] hover:border-[#04A148]/50 hover:shadow-[0_10px_24px_-12px_rgba(8,56,30,0.16)]'
      }`}
    >
      {/* Consistent 1:1 Studio Product Image Container */}
      <div className="relative aspect-square w-full bg-[#F6F7F6] overflow-hidden border-b border-[#EDF1EE]">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={400}
          height={400}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />

        {/* Top-Left Promotional / Rank Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
          {discountPercent !== null && (
            <span className="inline-flex items-center rounded bg-[#E61E2A] px-2 py-0.5 text-[11px] font-black text-white tracking-tight shadow-xs tabular-nums">
              -{discountPercent}%
            </span>
          )}

          {showRankBadge && typeof product.rank === 'number' && (
            <span className="inline-flex items-center rounded bg-[#0C2918] px-2 py-0.5 text-[10px] font-extrabold text-[#FFF08A] tabular-nums">
              TOP {product.rank}
            </span>
          )}

          {!discountPercent && product.promoBadge && (
            <span className="inline-flex items-center rounded bg-[#027A36] px-2 py-0.5 text-[10px] font-extrabold text-white">
              {product.promoBadge}
            </span>
          )}
        </div>

        {/* Explicit DEMO Indicator */}
        {product.isDemo && (
          <span className="absolute top-2.5 right-2.5 rounded bg-white/92 border border-[#D4DFD8] px-1.5 py-0.5 text-[10px] font-bold text-[#4B6355]">
            DEMO
          </span>
        )}
      </div>

      {/* Product Merchandising Body */}
      <div className="flex-1 flex flex-col justify-between p-3.5 sm:p-4 gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-bold text-[#027A36] truncate">
              {product.categoryName}
            </span>
            <span className="text-gray-400 shrink-0">{product.unitLabel}</span>
          </div>

          <h3 className="text-sm font-bold text-[#0C2918] leading-snug line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>

          {product.promoBadge && discountPercent !== null && (
            <p className="inline-block rounded bg-[#FFF1F2] px-2 py-0.5 text-[11px] font-bold text-[#C81622]">
              {product.promoBadge}
            </p>
          )}
        </div>

        {/* Pricing & Merchandising Footer */}
        <div className="pt-2.5 border-t border-[#F0F4F1] space-y-1.5">
          {typeof displayPrice === 'number' ? (
            <div className="flex items-baseline gap-2 flex-wrap">
              <span
                className={`text-lg sm:text-xl font-black tabular-nums leading-none ${
                  hasPromoPrice ? 'text-[#D91620]' : 'text-[#0C2918]'
                }`}
              >
                ฿{displayPrice.toLocaleString('th-TH')}
              </span>

              {hasPromoPrice && typeof product.originalPrice === 'number' && (
                <span className="text-xs font-medium text-gray-400 line-through tabular-nums">
                  ฿{product.originalPrice.toLocaleString('th-TH')}
                </span>
              )}
            </div>
          ) : (
            <p className="text-xs font-bold text-[#027A36]">สอบถามราคา ณ สาขา</p>
          )}

          <div className="flex items-center justify-between gap-2 text-[11px]">
            {product.memberBonusLabel ? (
              <span className="font-bold text-[#027A36] truncate">
                {product.memberBonusLabel}
              </span>
            ) : (
              <span className="text-gray-500 truncate">
                {product.periodLabel || 'สินค้าตัวอย่างหน้าร้าน'}
              </span>
            )}
            <span className="text-[10px] font-semibold text-gray-400 shrink-0">
              ชมสินค้าที่สาขา
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
