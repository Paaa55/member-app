/**
 * Retail Storefront Type Architecture (Phase 1.1).
 *
 * Designed for seamless replacement with the real NestJS Product Catalog,
 * Promotions, and CMS APIs in Phase 2 without refactoring UI components.
 *
 * All demo datasets MUST set `isDemo: true` so the UI clearly identifies
 * sample merchandising data and never implies live purchasable inventory.
 */

export type RetailDataSource = 'demo' | 'api';

export interface Banner {
  id: string;
  eyebrow: string;
  badge?: string;
  headline: string;
  supportingText: string;
  offerHighlight?: string;
  periodLabel?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  desktopImage: string;
  mobileImage?: string;
  imageAlt: string;
  theme: 'green' | 'red' | 'dark-green';
  isDemo: boolean;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  itemCountLabel: string;
  iconKey:
    | 'groceries'
    | 'beverages'
    | 'homecare'
    | 'personal'
    | 'kitchen'
    | 'snacks'
    | 'fresh'
    | 'seasonal';
  accentBg: string;
  accentText: string;
  isDemo: boolean;
}

export type ProductShowcaseTag = 'hot-deal' | 'new-arrival' | 'recommended' | 'best-seller';

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  unitLabel: string;
  categoryId: string;
  categoryName: string;
  image: string;
  imageAlt: string;
  /** Demo display prices only — never represent live POS/e-commerce inventory */
  originalPrice?: number;
  promoPrice?: number;
  price?: number;
  promoBadge?: string;
  periodLabel?: string;
  memberBonusLabel?: string;
  rank?: number;
  tags: ProductShowcaseTag[];
  isDemo: boolean;
}

export type PromotionCategory = 'all' | 'hot-deal' | 'member' | 'savings' | 'seasonal';

export interface Promotion {
  id: string;
  slug: string;
  title: string;
  summary: string;
  badge: string;
  category: Exclude<PromotionCategory, 'all'>;
  categoryLabel: string;
  startDate?: string;
  endDate?: string;
  periodLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  featured?: boolean;
  memberOnly?: boolean;
  isDemo: boolean;
}

export interface Campaign {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  periodLabel: string;
  badge: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  tone: 'green' | 'amber' | 'red';
  isDemo: boolean;
}

export type NewsCategory = 'all' | 'activity' | 'announcement' | 'community';

export interface RetailNewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  publishedLabel: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  readTimeLabel: string;
  isDemo: boolean;
}

export interface CompanyInfo {
  legalNameTh: string;
  brandNameTh: string;
  brandNameEn: string;
  tagline: string;
  headquartersAddress: string;
  officePhone: string;
  callCenterPhone: string;
  branchCount: number;
  provinces: string[];
  servicePillars: {
    id: string;
    title: string;
    description: string;
  }[];
  aboutOverview: string[];
  aboutPlaceholderNote: string;
}

/**
 * Backwards-compatible alias kept so existing imports keep working cleanly.
 */
export type RetailPromotion = Promotion;
export type HeroSlide = Banner;

/**
 * Computes rounded discount percentage ONLY when originalPrice > promoPrice > 0.
 * Returns null if pricing inputs cannot support a valid discount calculation.
 */
export function calculateDiscountPercent(
  originalPrice?: number,
  promoPrice?: number,
): number | null {
  if (
    typeof originalPrice !== 'number' ||
    typeof promoPrice !== 'number' ||
    originalPrice <= 0 ||
    promoPrice <= 0 ||
    promoPrice >= originalPrice
  ) {
    return null;
  }
  return Math.round(((originalPrice - promoPrice) / originalPrice) * 100);
}
