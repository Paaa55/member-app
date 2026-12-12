import Link from 'next/link';
import ProductCard from '@/components/retail/ProductCard';
import { IconChevronRight, IconStar } from '@/components/ui/Icons';
import { RETAIL_ROUTES } from '@/lib/routes';
import { Product } from '@/types/retail';

interface BestSellersSectionProps {
  products: Product[];
}

export default function BestSellersSection({ products }: BestSellersSectionProps) {
  const rankedProducts = [...products]
    .sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99))
    .slice(0, 6);

  if (rankedProducts.length === 0) return null;

  return (
    <section
      id="best-sellers"
      aria-labelledby="home-best-sellers-heading"
      className="bg-[#F3F5F4] border-y border-[#E2E7E4] py-10 sm:py-14 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-[#0C2918] px-2.5 py-0.5 text-[11px] font-extrabold text-[#FFF08A]">
                <IconStar className="w-3 h-3" />
                <span>BEST SELLERS</span>
              </span>
              <span className="rounded bg-white border border-[#D4DFD8] px-2 py-0.5 text-[10px] font-bold text-[#3D5B4A]">
                อันดับตัวอย่าง · DEMO
              </span>
            </div>
            <h2
              id="home-best-sellers-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight"
            >
              สินค้าขายดี &amp; ยอดนิยมประจำบ้าน
            </h2>
          </div>

          <Link
            href={RETAIL_ROUTES.PROMOTIONS}
            className="inline-flex items-center gap-1 self-start sm:self-end text-sm font-extrabold text-[#027A36] hover:text-[#025625] transition"
          >
            <span>ดูโปรโมชั่นสินค้าทั้งหมด</span>
            <IconChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontal Merchandising Shelf on Mobile, Crisp 3/6 Grid on Tablet/Desktop */}
        <div className="flex lg:grid lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory no-scrollbar">
          {rankedProducts.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[210px] sm:w-[230px] lg:w-auto"
            >
              <ProductCard product={product} showRankBadge />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
