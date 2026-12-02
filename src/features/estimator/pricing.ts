import type { Locale } from '@/i18n/ui';
import { buildWhatsAppUrl, formatInteger, formatJod, getUi, localePath } from '@/i18n/utils';

export type AccommodationTier = 'heritage' | 'boutique' | 'luxury';
export type GuideStyle = 'shared' | 'private';
export type AddonId = 'airportTransfer' | 'petraByNight' | 'wadiRumStargaze' | 'aqabaSnorkel';

export const ACCOMMODATION_TIERS: readonly AccommodationTier[] = [
  'heritage',
  'boutique',
  'luxury'
] as const;

export const GUIDE_STYLES: readonly GuideStyle[] = ['shared', 'private'] as const;

export const ADDON_IDS: readonly AddonId[] = [
  'airportTransfer',
  'petraByNight',
  'wadiRumStargaze',
  'aqabaSnorkel'
] as const;

export interface EstimatorPackageOption {
  slug: string;
  title: string;
  days: number;
  nights: number;
  startingPriceJod: number;
}

export interface EstimatorInput {
  packageSlug: string;
  travelers: number;
  tier: AccommodationTier;
  style: GuideStyle;
  addons: AddonId[];
}

export interface PriceBreakdown {
  baseSubtotalJod: number;
  privateSupplementJod: number;
  addonsTotalJod: number;
  totalJod: number;
  perTravelerJod: number;
}

export const TIER_MULTIPLIER: Record<AccommodationTier, number> = {
  heritage: 1,
  boutique: 1.35,
  luxury: 1.85
};

export const PRIVATE_GUIDE_DAILY_JOD = 45;

export const ADDON_RATES: Record<AddonId, { amountJod: number; mode: 'booking' | 'person' }> = {
  airportTransfer: { amountJod: 45, mode: 'booking' },
  petraByNight: { amountJod: 30, mode: 'person' },
  wadiRumStargaze: { amountJod: 35, mode: 'person' },
  aqabaSnorkel: { amountJod: 40, mode: 'person' }
};

export function roundFils(value: number): number {
  return Math.round(value * 1000) / 1000;
}

export function getGroupDiscountPercent(travelers: number): number {
  const safeTravelers = clampTravelers(travelers);
  if (safeTravelers >= 8) return 10;
  if (safeTravelers >= 4) return 5;
  return 0;
}

export function clampTravelers(count: number): number {
  if (!Number.isFinite(count)) return 2;
  return Math.min(12, Math.max(1, Math.round(count)));
}

export function calculateEstimate(
  pkg: EstimatorPackageOption,
  input: Omit<EstimatorInput, 'packageSlug'>
): PriceBreakdown {
  const travelers = clampTravelers(input.travelers);
  const groupFactor = 1 - getGroupDiscountPercent(travelers) / 100;
  const perPersonPackage = pkg.startingPriceJod * TIER_MULTIPLIER[input.tier] * groupFactor;
  const baseSubtotalJod = roundFils(perPersonPackage * travelers);

  const privateSupplementJod =
    input.style === 'private' ? roundFils(PRIVATE_GUIDE_DAILY_JOD * pkg.days) : 0;

  const addonsTotalJod = roundFils(
    input.addons.reduce((sum, id) => {
      const rate = ADDON_RATES[id];
      return sum + (rate.mode === 'booking' ? rate.amountJod : rate.amountJod * travelers);
    }, 0)
  );

  const totalJod = roundFils(baseSubtotalJod + privateSupplementJod + addonsTotalJod);
  const perTravelerJod = roundFils(totalJod / travelers);

  return {
    baseSubtotalJod,
    privateSupplementJod,
    addonsTotalJod,
    totalJod,
    perTravelerJod
  };
}

export function buildContactPrefillUrl(
  locale: Locale,
  input: EstimatorInput,
  totalJod: number
): string {
  const params = new URLSearchParams();
  params.set('package', input.packageSlug);
  params.set('travelers', String(clampTravelers(input.travelers)));
  params.set('tier', input.tier);
  params.set('style', input.style);
  if (input.addons.length > 0) {
    params.set('addons', input.addons.join(','));
  }
  params.set('estimate', totalJod.toFixed(3));
  return `${localePath(locale, 'contact')}?${params.toString()}`;
}

export interface InquiryComposerInput {
  locale: Locale;
  packageTitle: string;
  travelers: number;
  tier: AccommodationTier;
  style: GuideStyle;
  addons: AddonId[];
  estimateJod: number;
  guestName?: string;
  travelDate?: string;
  notes?: string;
}

export function composeInquiryMessage(data: InquiryComposerInput): string {
  const ui = getUi(data.locale);
  const tierLabel = ui.estimator.tiers[data.tier].label;
  const styleLabel = ui.estimator.styles[data.style].label;
  const addonsLabels = data.addons.map((id) => ui.estimator.addons[id].label);
  const estimateFormatted = formatJod(data.estimateJod, data.locale);
  const travelersFormatted = formatInteger(clampTravelers(data.travelers), data.locale);

  if (data.locale === 'ar') {
    const lines = [
      'مرحباً فريق درب الأردن (رسالة عرض تجريبي)،',
      `أرغب بالاستفسار عن الباقة: ${data.packageTitle}`,
      `عدد المسافرين: ${travelersFormatted}`,
      `مستوى الإقامة: ${tierLabel}`,
      `أسلوب الجولة: ${styleLabel}`,
      addonsLabels.length > 0 ? `إضافات مختارة: ${addonsLabels.join('، ')}` : null,
      data.travelDate ? `التاريخ المقترح: ${data.travelDate}` : null,
      `التكلفة التقديرية من الحاسبة: ${estimateFormatted}`,
      data.guestName ? `الاسم: ${data.guestName}` : null,
      data.notes ? `ملاحظات: ${data.notes}` : null
    ];
    return lines.filter((line): line is string => Boolean(line)).join('\n');
  }

  const lines = [
    'Hello Darb Jordan team (Demo inquiry),',
    `Selected package: ${data.packageTitle}`,
    `Travelers: ${travelersFormatted}`,
    `Accommodation tier: ${tierLabel}`,
    `Guide style: ${styleLabel}`,
    addonsLabels.length > 0 ? `Optional add-ons: ${addonsLabels.join(', ')}` : null,
    data.travelDate ? `Preferred arrival date: ${data.travelDate}` : null,
    `Estimator total: ${estimateFormatted}`,
    data.guestName ? `Guest name: ${data.guestName}` : null,
    data.notes ? `Notes: ${data.notes}` : null
  ];
  return lines.filter((line): line is string => Boolean(line)).join('\n');
}

export function buildInquiryWhatsAppHref(data: InquiryComposerInput): string {
  return buildWhatsAppUrl(composeInquiryMessage(data));
}
