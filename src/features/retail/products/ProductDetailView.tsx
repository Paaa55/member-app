import Image from 'next/image';
import Link from 'next/link';
import {
  Catalog20Product,
  getCatalogDiscountPercent,
} from '@/data/retail/products20Catalog';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import {
  IconArrowLeft,
  IconCheck,
  IconChevronRight,
  IconCrown,
  IconPin,
  IconShield,
  IconShoppingBag,
  IconShoppingCart,
  IconStore,
} from '@/components/ui/Icons';

interface ProductDetailViewProps {
  product: Catalog20Product;
  relatedProducts: Catalog20Product[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const discountPercent = getCatalogDiscountPercent(product);
  const hasPromo = discountPercent !== null && typeof product.originalPrice === 'number';
  const estimatedPoints = Math.max(1, Math.floor(product.price / 25));

  return (
    <main className="flex-1 bg-[#F7FAF8] text-[#112418]">
      {/* Compact Breadcrumb & Back Strip */}
      <div className="bg-white border-b border-[#E3ECE6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#5A7264] min-w-0">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li>
                <Link href={RETAIL_ROUTES.HOME} className="hover:text-[#027A36] transition">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={RETAIL_ROUTES.PRODUCTS} className="hover:text-[#027A36] transition">
                  สินค้า
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`${RETAIL_ROUTES.PRODUCTS}?category=${product.categoryId}`}
                  className="hover:text-[#027A36] transition"
                >
                  {product.categoryName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#027A36] font-bold truncate max-w-[220px] sm:max-w-md">
                {product.name}
              </li>
            </ol>
          </nav>

          <Link
            href={RETAIL_ROUTES.PRODUCTS}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#027A36] hover:text-[#025625] transition shrink-0"
          >
            <IconArrowLeft className="w-3.5 h-3.5" />
            <span>กลับหน้ารวมสินค้า</span>
          </Link>
        </div>
      </div>

      {/* Main Product Showcase Card */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9">
        <div className="rounded-3xl border border-[#DFEAE3] bg-white p-4 sm:p-7 lg:p-8 shadow-[0_8px_30px_rgba(12,41,24,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            {/* Left: Visual Stage + Assurance Strip */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F4FAF6] border border-[#E3EFE7] group">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-contain p-6 sm:p-8 transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {/* Top-Left Badges */}
                <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-white/95 border border-[#DCE6E0] px-2 py-0.5 text-[11px] font-extrabold text-[#4E6458] shadow-2xs">
                    DEMO
                  </span>
                  {discountPercent !== null && (
                    <span className="rounded-md bg-[#E61E2A] px-2.5 py-0.5 text-[11px] font-black text-white shadow-xs">
                      ลด {discountPercent}%
                    </span>
                  )}
                  {product.badge && (
                    <span className="rounded-md bg-[#027A36] px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
                      {product.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Store Assurance Mini Badges */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-[#F6FAF7] border border-[#E5EFE9] p-2.5 text-center space-y-1">
                  <IconStore className="w-4 h-4 text-[#027A36] mx-auto" />
                  <p className="text-[11px] font-bold text-[#0C2918] leading-tight">
                    {TUENJAI_COMPANY_INFO.branchCount} สาขาภาคใต้
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6FAF7] border border-[#E5EFE9] p-2.5 text-center space-y-1">
                  <IconCrown className="w-4 h-4 text-[#CA8A04] mx-auto" />
                  <p className="text-[11px] font-bold text-[#0C2918] leading-tight">
                    รับแต้ม TJ Member
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6FAF7] border border-[#E5EFE9] p-2.5 text-center space-y-1">
                  <IconShield className="w-4 h-4 text-[#027A36] mx-auto" />
                  <p className="text-[11px] font-bold text-[#0C2918] leading-tight">
                    ครบดี ถูกดี
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Product Info, Mixed Pricing, Specs & Disabled Cart/Buy */}
            <div className="lg:col-span-7 space-y-5">
              {/* Category + SKU */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`${RETAIL_ROUTES.PRODUCTS}?category=${product.categoryId}`}
                  className="inline-flex items-center rounded-full bg-[#E9F7EF] px-3 py-1 text-xs font-extrabold text-[#027A36] hover:bg-[#D5F0E0] transition"
                >
                  {product.categoryName}
                </Link>
                <span className="font-mono text-xs text-[#6B8074]">รหัสสินค้า: {product.sku}</span>
              </div>

              {/* Product Title */}
              <div>
                <h1 className="text-xl sm:text-3xl font-extrabold text-[#0C2918] tracking-tight leading-snug">
                  {product.name}
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm text-[#546B5E]">
                  หน่วยจำหน่าย: <strong className="text-[#0C2918]">{product.unitLabel}</strong> ·
                  ราคาตัวอย่างเพื่อแสดงแคตตาล็อก (DEMO)
                </p>
              </div>

              {/* Prominent Retail Price Box */}
              <div className="rounded-2xl bg-gradient-to-r from-[#F4FAF6] via-[#F9FCF9] to-[#FFFBEB] border border-[#DCECE2] p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-black text-[#E61E2A] tabular-nums leading-none">
                      ฿{product.price.toLocaleString('th-TH')}
                    </span>
                    {hasPromo && typeof product.originalPrice === 'number' && (
                      <>
                        <span className="text-base font-semibold text-[#8A9D92] line-through tabular-nums">
                          ฿{product.originalPrice.toLocaleString('th-TH')}
                        </span>
                        <span className="rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-xs font-extrabold text-[#C81622]">
                          ประหยัด ฿{(product.originalPrice - product.price).toLocaleString('th-TH')}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#063B1F] px-3 py-1 text-[11px] font-bold text-[#FFF08A]">
                    <IconCrown className="w-3.5 h-3.5 shrink-0" />
                    <span>ช้อปหน้าร้านรับประมาณ +{estimatedPoints} แต้ม TJ Member</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h2 className="text-sm font-extrabold text-[#0C2918]">รายละเอียดสินค้า</h2>
                <p className="text-sm text-[#3F5649] leading-relaxed">{product.description}</p>
              </div>

              {/* Key Highlights */}
              <div className="space-y-2">
                <h2 className="text-sm font-extrabold text-[#0C2918]">จุดเด่นสินค้า</h2>
                <ul className="space-y-2">
                  {product.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#344C3E]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9F7EF] text-[#027A36]">
                        <IconCheck className="w-3 h-3" />
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disabled E-Commerce Action Panel (Quantity + Cart + Buy) */}
              <div className="rounded-2xl border border-[#E2ECE6] bg-[#FAFDFB] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#475E51]">
                    สั่งซื้อออนไลน์ (เปิดให้บริการเร็ว ๆ นี้)
                  </span>
                  <div className="inline-flex items-center rounded-lg border border-[#D7E2DC] bg-[#F1F5F3] text-xs font-bold text-[#8A9C92] select-none">
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      aria-label="ลดจำนวน (ยังไม่เปิดใช้งาน)"
                      className="px-3 py-1.5 cursor-not-allowed"
                    >
                      −
                    </button>
                    <span className="px-3 py-1.5 border-x border-[#D7E2DC]">1</span>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      aria-label="เพิ่มจำนวน (ยังไม่เปิดใช้งาน)"
                      className="px-3 py-1.5 cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="ระบบตะกร้าสินค้าออนไลน์ยังไม่เปิดให้บริการ"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4DFD8] bg-[#EFF4F1] py-3 px-4 text-sm font-bold text-[#7F9388] cursor-not-allowed select-none"
                  >
                    <IconShoppingCart className="w-4 h-4 shrink-0" />
                    <span>เพิ่มลงตะกร้า (เร็ว ๆ นี้)</span>
                  </button>

                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="ระบบสั่งซื้อออนไลน์ยังไม่เปิดให้บริการ"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D7E2DC] py-3 px-4 text-sm font-extrabold text-[#687C71] cursor-not-allowed select-none"
                  >
                    <IconShoppingBag className="w-4 h-4 shrink-0" />
                    <span>ซื้อเลย (ยังไม่เปิดใช้งาน)</span>
                  </button>
                </div>

                {/* Real Working Offline / Member CTAs */}
                <div className="pt-2 border-t border-[#E6EFE9] flex flex-wrap items-center gap-2.5">
                  <Link
                    href={RETAIL_ROUTES.BRANCHES}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#027A36] hover:bg-[#025625] px-4 py-2 text-xs font-bold text-white transition"
                  >
                    <IconPin className="w-3.5 h-3.5" />
                    <span>ค้นหาสาขาเตือนใจใกล้ฉัน</span>
                  </Link>
                  <a
                    href={MINIAPP_ROUTES.ENTRY}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#FDE047] px-4 py-2 text-xs font-extrabold text-[#713F12] transition"
                  >
                    <IconCrown className="w-3.5 h-3.5" />
                    <span>เปิดบัตร TJ Member สะสมแต้ม</span>
                  </a>
                </div>
              </div>

              {/* Specifications Table */}
              <div className="space-y-2 pt-1">
                <h2 className="text-sm font-extrabold text-[#0C2918]">ข้อมูลจำเพาะ</h2>
                <dl className="divide-y divide-[#EDF4F0] rounded-2xl border border-[#E4EFE8] bg-white overflow-hidden">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-12 gap-2 px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <dt className="col-span-5 sm:col-span-4 font-bold text-[#52695C]">
                        {spec.label}
                      </dt>
                      <dd className="col-span-7 sm:col-span-8 font-medium text-[#0C2918]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-products-heading"
          className="max-w-6xl mx-auto px-4 sm:px-6 pb-12"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2
              id="related-products-heading"
              className="text-lg sm:text-xl font-extrabold text-[#0C2918]"
            >
              สินค้าที่คุณอาจสนใจ
            </h2>
            <Link
              href={RETAIL_ROUTES.PRODUCTS}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#027A36] hover:text-[#025625] transition"
            >
              <span>ดูสินค้าทั้งหมด</span>
              <IconChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {relatedProducts.map((item) => {
              const itemDiscount = getCatalogDiscountPercent(item);
              return (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#E2ECE6] bg-white overflow-hidden shadow-[0_2px_10px_rgba(12,41,24,0.04)] hover:border-[#04A148]/50 hover:shadow-[0_10px_24px_rgba(4,161,72,0.1)] transition"
                >
                  <div className="relative aspect-square bg-[#F6FAF7] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.05]"
                    />
                    {itemDiscount !== null && (
                      <span className="absolute top-2.5 right-2.5 rounded-md bg-[#E61E2A] px-2 py-0.5 text-[10px] font-black text-white">
                        -{itemDiscount}%
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-[#027A36]">
                        {item.categoryName}
                      </span>
                      <h3 className="mt-0.5 text-xs sm:text-sm font-bold text-[#0C2918] group-hover:text-[#027A36] line-clamp-2 leading-snug transition">
                        {item.name}
                      </h3>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base sm:text-lg font-black text-[#E61E2A] tabular-nums">
                        ฿{item.price.toLocaleString('th-TH')}
                      </span>
                      {typeof item.originalPrice === 'number' && item.originalPrice > item.price && (
                        <span className="text-xs text-[#8A9D92] line-through tabular-nums">
                          ฿{item.originalPrice.toLocaleString('th-TH')}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
