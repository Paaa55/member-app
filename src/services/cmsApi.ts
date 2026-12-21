import { apiRequest, getApiBaseUrl } from '@/services/apiClient';
import { RETAIL_ROUTES } from '@/lib/routes';
import type { HomeBannerSlide } from '@/data/retail/homeShowcase';
import type { Promotion } from '@/types/retail';
import type {
  CouponItem,
  MissionItem,
  PromoItem,
  RedeemRewardItem,
} from '@/data/memberCatalog';

export type CmsChannel = 'RETAIL' | 'MINIAPP' | 'BOTH';
export type CmsBannerSlot = 'HERO' | 'PROMO_STRIP' | 'POPUP' | 'TICKER';

export interface PublicCmsBanner {
  id: string;
  title: string;
  subtitle: string | null;
  channel: CmsChannel;
  slot: CmsBannerSlot;
  desktopImageUrl: string;
  mobileImageUrl: string | null;
  linkUrl: string | null;
  sortOrder: number;
  startAt: string | null;
  endAt: string | null;
}

export interface PublicCmsPromotion {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  description: string | null;
  imageUrl: string;
  badge: string | null;
  channel: CmsChannel;
  branchCodes: string[];
  startAt: string | null;
  endAt: string | null;
  isFeatured: boolean;
}

export interface PublicCmsCoupon {
  id: string;
  code: string;
  posPromoCode: string | null;
  title: string;
  description: string | null;
  imageUrl: string | null;
  discountType: 'FIXED_AMOUNT' | 'PERCENT' | 'FREE_ITEM';
  discountValue: string | number;
  minSpend: string | number;
  pointsCost: number;
  triggerType: 'MANUAL_CLAIM' | 'BIRTHDAY' | 'WELCOME' | 'POINT_REDEEM';
  endAt: string | null;
}

export interface PublicCmsMissionDisplay {
  id: string;
  posMissionId: number;
  displayTitle: string;
  description: string | null;
  rewardLabel: string;
  targetCount: number;
  unitLabel: string;
  demoCurrent: number;
  category: 'SHOPPING' | 'FRESH' | 'COFFEE' | 'INVITE';
  imageUrl: string | null;
  sortOrder: number;
}

export interface PublicCmsReward {
  id: string;
  posItemCode: string;
  title: string;
  description: string | null;
  tag: string | null;
  imageUrl: string;
  pointsCost: number;
  stockQty: number | null;
  branchCodes: string[];
  startAt: string | null;
  endAt: string | null;
  sortOrder: number;
}

function isSafeCmsUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatThaiShortDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('th-TH', {
    day: 'numeric',
    month: 'short',
    year: '2-digit',
  }).format(date);
}

function formatPeriodLabel(startAt: string | null, endAt: string | null): string {
  const start = formatThaiShortDate(startAt);
  const end = formatThaiShortDate(endAt);
  if (start && end) return `${start} – ${end}`;
  if (end) return `ถึง ${end}`;
  if (start) return `ตั้งแต่ ${start}`;
  return 'โปรโมชั่นประจำร้าน';
}

export async function fetchPublicBanners(
  channel: 'RETAIL' | 'MINIAPP',
  slot: CmsBannerSlot = 'HERO',
  signal?: AbortSignal,
): Promise<PublicCmsBanner[]> {
  if (!getApiBaseUrl()) return [];
  try {
    const data = await apiRequest<PublicCmsBanner[]>(
      `/api/cms/banners?channel=${channel}&slot=${slot}`,
      { signal, cache: 'no-store' },
    );
    return Array.isArray(data)
      ? data.filter((item) => isSafeCmsUrl(item.desktopImageUrl))
      : [];
  } catch {
    return [];
  }
}

export async function fetchPublicPromotions(
  channel: 'RETAIL' | 'MINIAPP',
  signal?: AbortSignal,
): Promise<PublicCmsPromotion[]> {
  if (!getApiBaseUrl()) return [];
  try {
    const data = await apiRequest<PublicCmsPromotion[]>(
      `/api/cms/promotions?channel=${channel}`,
      { signal, cache: 'no-store' },
    );
    return Array.isArray(data)
      ? data.filter((item) => isSafeCmsUrl(item.imageUrl))
      : [];
  } catch {
    return [];
  }
}

export async function fetchPublicCoupons(
  signal?: AbortSignal,
): Promise<PublicCmsCoupon[]> {
  if (!getApiBaseUrl()) return [];
  try {
    const data = await apiRequest<PublicCmsCoupon[]>('/api/cms/coupons', {
      signal,
      cache: 'no-store',
    });
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchPublicMissionDisplays(
  signal?: AbortSignal,
): Promise<PublicCmsMissionDisplay[]> {
  if (!getApiBaseUrl()) return [];
  try {
    const data = await apiRequest<PublicCmsMissionDisplay[]>(
      '/api/cms/mission-displays',
      {
        signal,
        cache: 'no-store',
      },
    );
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchPublicRewards(
  signal?: AbortSignal,
): Promise<PublicCmsReward[]> {
  if (!getApiBaseUrl()) return [];
  try {
    const data = await apiRequest<PublicCmsReward[]>('/api/cms/rewards', {
      signal,
      cache: 'no-store',
    });
    return Array.isArray(data)
      ? data.filter((item) => isSafeCmsUrl(item.imageUrl))
      : [];
  } catch {
    return [];
  }
}

export interface LiveHeroSlide extends HomeBannerSlide {
  mobileImage?: string | null;
}

export function mapCmsBannerToHeroSlide(banner: PublicCmsBanner): LiveHeroSlide {
  return {
    id: `cms-banner-${banner.id}`,
    title: banner.title,
    image: banner.desktopImageUrl,
    mobileImage: isSafeCmsUrl(banner.mobileImageUrl) ? banner.mobileImageUrl : null,
    imageAlt: banner.subtitle ? `${banner.title} — ${banner.subtitle}` : banner.title,
    href: isSafeCmsUrl(banner.linkUrl) ? banner.linkUrl : RETAIL_ROUTES.PROMOTIONS,
    isDemo: false,
  };
}

export function mapCmsPromotionToRetail(promo: PublicCmsPromotion): Promotion {
  const category = promo.isFeatured ? 'hot-deal' : 'savings';
  const summaryText = promo.summary?.trim() || '';
  const conditionLines = promo.description
    ? promo.description
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => Boolean(line) && line !== summaryText)
    : [];

  return {
    id: `cms-promo-${promo.id}`,
    slug: promo.slug,
    title: promo.title,
    summary: summaryText || 'สิทธิพิเศษสำหรับลูกค้าและสมาชิก TJ Member เตือนใจพาณิชย์',
    badge: promo.badge || 'โปรโมชั่นพิเศษ',
    category,
    categoryLabel: promo.isFeatured ? 'โปรโมชั่นแรง' : 'แพ็กประหยัด',
    startDate: promo.startAt ?? undefined,
    endDate: promo.endAt ?? undefined,
    periodLabel: formatPeriodLabel(promo.startAt, promo.endAt),
    image: promo.imageUrl,
    imageAlt: promo.title,
    highlights:
      conditionLines.length > 0
        ? conditionLines.slice(0, 3)
        : [
            promo.branchCodes.length > 0
              ? `ร่วมรายการ ${promo.branchCodes.length} สาขา`
              : 'ร่วมรายการทุกสาขาเตือนใจพาณิชย์',
          ],
    featured: promo.isFeatured,
    isDemo: false,
  };
}

export function mapCmsPromotionToMiniApp(promo: PublicCmsPromotion): PromoItem {
  const summaryText = promo.summary?.trim() || '';
  const conditionLines = promo.description
    ? promo.description
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => Boolean(line) && line !== summaryText)
    : [];

  return {
    id: `cms-promo-${promo.id}`,
    image: promo.imageUrl,
    title: promo.title,
    subtitle: summaryText || 'สิทธิพิเศษสำหรับสมาชิก TJ Member',
    badge: promo.badge || 'โปรโมชั่นพิเศษ',
    period: formatPeriodLabel(promo.startAt, promo.endAt),
    // แสดงเฉพาะข้อความสรุปสั้นๆ ใต้หัวข้อ (ไม่ซ้ำกับเงื่อนไขทีละข้อในกล่องด้านล่าง)
    description: summaryText,
    highlights:
      conditionLines.length > 0
        ? conditionLines
        : [
            promo.branchCodes.length > 0
              ? `ร่วมรายการ ${promo.branchCodes.length} สาขาที่กำหนด`
              : 'ร่วมรายการทุกสาขาเตือนใจพาณิชย์',
            'แสดงบัตรสมาชิก TJ Member ที่แคชเชียร์ก่อนชำระเงิน',
          ],
  };
}

export function mapCmsCouponToMiniApp(coupon: PublicCmsCoupon): CouponItem {
  const discountLabel =
    coupon.discountType === 'FIXED_AMOUNT'
      ? `ลด ${Number(coupon.discountValue).toLocaleString()}฿`
      : coupon.discountType === 'PERCENT'
        ? `ลด ${Number(coupon.discountValue)}%`
        : 'รับฟรี';

  const minSpendText =
    Number(coupon.minSpend) > 0
      ? `เมื่อช้อปครบ ${Number(coupon.minSpend).toLocaleString()} บาท`
      : 'ไม่มีขั้นต่ำในการซื้อ';

  const defaultImage =
    coupon.triggerType === 'BIRTHDAY'
      ? '/images/coupons/coupon-birthday.svg'
      : '/images/coupons/coupon-50.svg';

  const scannableCode = coupon.posPromoCode || coupon.code;

  return {
    id: `cms-coupon-${coupon.id}`,
    image: isSafeCmsUrl(coupon.imageUrl) ? coupon.imageUrl : defaultImage,
    title: coupon.title,
    desc: `${discountLabel} · ${minSpendText}`,
    exp: coupon.endAt ? `หมดอายุ ${formatThaiShortDate(coupon.endAt)}` : 'ใช้ได้ตลอดแคมเปญ',
    tag:
      coupon.triggerType === 'BIRTHDAY'
        ? 'คูปองวันเกิด'
        : coupon.triggerType === 'WELCOME'
          ? 'สมาชิกใหม่'
          : discountLabel,
    code: coupon.code,
    barcodeValue: scannableCode,
    terms: [
      minSpendText,
      ...(coupon.description ? [coupon.description] : []),
      'แสดงบาร์โค้ดนี้ที่แคชเชียร์ก่อนชำระเงิน',
    ],
  };
}

export function mapCmsMissionToMiniApp(
  mission: PublicCmsMissionDisplay,
): MissionItem {
  const categoryMap: Record<
    PublicCmsMissionDisplay['category'],
    MissionItem['category']
  > = {
    SHOPPING: 'shopping',
    FRESH: 'fresh',
    COFFEE: 'coffee',
    INVITE: 'invite',
  };

  return {
    id: `cms-mission-${mission.posMissionId}`,
    title: mission.displayTitle,
    desc:
      mission.description?.trim() ||
      'สะสมยอดครบตามเงื่อนไขที่สาขาเตือนใจเพื่อรับของรางวัลพิเศษ',
    current: Math.max(0, Number(mission.demoCurrent) || 0),
    target: Math.max(1, Number(mission.targetCount) || 1),
    unit: mission.unitLabel?.trim() || 'ชิ้น',
    reward: mission.rewardLabel,
    category: categoryMap[mission.category] ?? 'shopping',
    imageUrl: isSafeCmsUrl(mission.imageUrl) ? mission.imageUrl : null,
  };
}

export function mapCmsRewardToMiniApp(
  reward: PublicCmsReward,
): RedeemRewardItem {
  return {
    id: `cms-reward-${reward.id}`,
    posItemCode: reward.posItemCode,
    image: reward.imageUrl,
    title: reward.title,
    desc:
      reward.description?.trim() ||
      'แลกรับสิทธิ์หรือของรางวัลได้ที่จุดบริการลูกค้าทุกสาขา',
    pointsCost: Math.max(0, Number(reward.pointsCost) || 0),
    tag: reward.tag?.trim() || 'สิทธิพิเศษสมาชิก',
  };
}
