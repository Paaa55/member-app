import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteConfig';
import { RETAIL_ROUTES } from '@/lib/routes';
import { CATALOG_20_PRODUCTS } from '@/data/retail/products20Catalog';

const LAST_MODIFIED = new Date('2026-12-15T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}${RETAIL_ROUTES.HOME}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.PRODUCTS}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.PROMOTIONS}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.BRANCHES}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.NEWS}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.ABOUT}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.PRIVACY}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}${RETAIL_ROUTES.TERMS}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  const productPages: MetadataRoute.Sitemap = CATALOG_20_PRODUCTS.map((product) => ({
    url: `${SITE_URL}${RETAIL_ROUTES.PRODUCTS}/${product.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticPages, ...productPages];
}
