/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import ProductCard from '@/components/retail/ProductCard';
import { IconCalendar, IconChevronRight, IconTag } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { Product, Promotion } from '@/types/retail';

interface HotPromotionsSectionProps {
  featuredPromotion: Promotion;
  dealProducts: Product[];
}

export default function HotPromotionsSection({
  featuredPromotion,
  dealProducts,
}: HotPromotionsSectionProps) {
  return (
    <section
      id="hot-promotions"
      aria-labelledby="home-hot-promotions-heading"
      className="bg-[#FFF9F9] border-b border-[#F2E0E2] py-10 sm:py-14 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Commercial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-[#E61E2A] px-2.5 py-0.5 text-[11px] font-black text-white">
                <IconTag className="w-3.5 h-3.5" />
                <span>HOT PROMOTIONS</span>
              </span>
              <span className="rounded bg-white border border-[#EBCBCE] px-2 py-0.5 text-[10px] font-bold text-[#7F1D1D]">
                ราคาโปรโมชั่นตัวอย่าง · DEMO
              </span>
            </div>
            <h2
              id="home-hot-promotions-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight"
            >
              โปรโมชั่นแรง &amp; ดีลสินค้าสุดคุ้ม
            </h2>
          </div>

          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="inline-flex items-center gap-1 self-start sm:self-end rounded-lg bg-[#E61E2A] hover:bg-[#C81622] px-4 py-2 text-xs sm:text-sm font-bold text-white transition shrink-0"
          >
            <span>ดูโปรโมชั่นทั้งหมด</span>
            <IconChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Editorial Lead Promotion Strip */}
        <article className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl border border-[#F0D3D6] bg-white">
          <div className="lg:col-span-5 bg-[#E9F7EF]">
            <img
              src={featuredPromotion.image}
              alt={featuredPromotion.imageAlt}
              width={640}
              height={340}
              loading="lazy"
              className="block h-full w-full aspect-[640/340] lg:aspect-auto object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-[#FFF1F2] border border-[#E61E2A]/25 px-2.5 py-0.5 text-xs font-extrabold text-[#C81622]">
                  {featuredPromotion.badge}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#027A36]">
                  <IconCalendar className="w-3.5 h-3.5" />
                  <span>{featuredPromotion.periodLabel}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C2918] leading-snug">
                {featuredPromotion.title}
              </h3>
              <p className="text-sm text-[#4A6254] leading-relaxed">
                {featuredPromotion.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F3ECEC]">
              <p className="text-xs font-semibold text-[#667D70]">
                *ข้อมูลสินค้าและราคาด้านล่างเป็นตัวอย่างการแสดงผล (DEMO)
              </p>
              <Link
                href={RETAIL_ROUTES.PROMOTIONS}
                className="inline-flex items-center gap-1 text-sm font-extrabold text-[#C81622] hover:text-[#991B1B] transition"
              >
                <span>ดูแคมเปญทั้งหมด</span>
                <IconChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>

        {/* Product Promotional Deals Grid (4-col Desktop, 2-col Mobile) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {dealProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} variant="deal" />
          ))}
        </div>
      </div>
    </section>
  );
}
