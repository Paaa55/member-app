/**
 * Type definitions for the public Retail Website experience.
 * Intentionally decoupled from member dashboard / POS schemas so
 * public CMS / Retail APIs can be plugged in cleanly in Phase 2.
 */

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  supportingText: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  image: string;
  imageAlt: string;
  highlightStat?: {
    value: string;
    label: string;
  };
}

export type PromotionCategory = 'all' | 'member' | 'savings' | 'seasonal';

export interface RetailPromotion {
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
