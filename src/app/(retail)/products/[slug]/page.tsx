import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailView from '@/features/retail/products/ProductDetailView';
import {
  CATALOG_20_PRODUCTS,
  getCatalogProductBySlug,
  getRelatedCatalogProducts,
} from '@/data/retail/products20Catalog';

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATALOG_20_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);

  if (!product) {
    return {
      title: 'ไม่พบสินค้า | เตือนใจพาณิชย์',
    };
  }

  return {
    title: `${product.name} · ฿${product.price.toLocaleString('th-TH')} | เตือนใจพาณิชย์`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedCatalogProducts(product, 4);

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
