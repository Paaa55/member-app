'use client';

import { useState } from 'react';
import { Product, ProductCategory, Promotion } from '@/types/retail';
import QuickCategoryNav from './QuickCategoryNav';
import HotPromotionsSection from './HotPromotionsSection';
import FeaturedProductsSection from './FeaturedProductsSection';

interface RetailStorefrontCatalogZoneProps {
  categories: ProductCategory[];
  featuredPromotion: Promotion;
  dealProducts: Product[];
  allProducts: Product[];
}

/**
 * Coordinates interactive DEMO category selection between QuickCategoryNav
 * and FeaturedProductsSection while keeping the rest of the storefront server-rendered.
 */
export default function RetailStorefrontCatalogZone({
  categories,
  featuredPromotion,
  dealProducts,
  allProducts,
}: RetailStorefrontCatalogZoneProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  return (
    <>
      <QuickCategoryNav
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
      />

      <HotPromotionsSection
        featuredPromotion={featuredPromotion}
        dealProducts={dealProducts}
      />

      <FeaturedProductsSection
        products={allProducts}
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onClearCategory={() => setSelectedCategoryId(null)}
      />
    </>
  );
}
