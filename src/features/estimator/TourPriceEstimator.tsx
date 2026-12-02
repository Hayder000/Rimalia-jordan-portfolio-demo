import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/i18n/ui';
import { formatInteger, formatJod, getUi } from '@/i18n/utils';
import { CustomSelect } from '@/features/ui/CustomSelect';
import {
  ACCOMMODATION_TIERS,
  ADDON_IDS,
  ADDON_RATES,
  GUIDE_STYLES,
  PRIVATE_GUIDE_DAILY_JOD,
  TIER_MULTIPLIER,
  buildContactPrefillUrl,
  buildInquiryWhatsAppHref,
  calculateEstimate,
  clampTravelers,
  getGroupDiscountPercent,
  roundFils,
  type AccommodationTier,
  type AddonId,
  type EstimatorPackageOption,
  type GuideStyle
} from './pricing';

function useAnimatedValue(target: number, durationMs = 260): number {
  const [display, setDisplay] = useState<number>(target);
  const currentRef = useRef<number>(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (Math.abs(target - startVal) < 0.001) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = startVal + (target - startVal) * eased;
      currentRef.current = next;
      setDisplay(next);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return display;
}

interface TourPriceEstimatorProps {
  locale: Locale;
  packages: EstimatorPackageOption[];
  initialPackageSlug?: string;
}

const STORAGE_KEY = 'darb-jordan-estimator-v1';

export function TourPriceEstimator({
  locale,
  packages,
  initialPackageSlug
}: TourPriceEstimatorProps) {
  const ui = getUi(locale);
  const baseId = useId();
  const selectId = `${baseId}-pkg`;
  const defaultSlug = initialPackageSlug ?? packages[0]?.slug ?? 'classic-jordan';

  const [packageSlug, setPackageSlug] = useState<string>(defaultSlug);
  const [travelers, setTravelers] = useState<number>(2);
  const [tier, setTier] = useState<AccommodationTier>('boutique');
  const [style, setStyle] = useState<GuideStyle>('private');
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [restoredNotice, setRestoredNotice] = useState<boolean>(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramPkg = params.get('package');
      if (paramPkg && packages.some((p) => p.slug === paramPkg)) {
        setPackageSlug(paramPkg);
        return;
      }

      if (initialPackageSlug) {
        return;
      }

      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<{
        packageSlug: string;
        travelers: number;
        tier: AccommodationTier;
        style: GuideStyle;
        addons: AddonId[];
      }>;
      if (parsed.packageSlug && packages.some((p) => p.slug === parsed.packageSlug)) {
        setPackageSlug(parsed.packageSlug);
      }
      if (typeof parsed.travelers === 'number') {
        setTravelers(clampTravelers(parsed.travelers));
      }
      if (parsed.tier && ACCOMMODATION_TIERS.includes(parsed.tier)) {
        setTier(parsed.tier);
      }
      if (parsed.style && GUIDE_STYLES.includes(parsed.style)) {
        setStyle(parsed.style);
      }
      if (Array.isArray(parsed.addons)) {
        setAddons(parsed.addons.filter((item): item is AddonId => ADDON_IDS.includes(item)));
      }
      setRestoredNotice(true);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, [initialPackageSlug, packages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ packageSlug, travelers, tier, style, addons })
      );
    } catch {
      // Ignore storage write failures
    }
  }, [packageSlug, travelers, tier, style, addons]);

  const activePackage = useMemo(
    () => packages.find((item) => item.slug === packageSlug) ?? packages[0],
    [packageSlug, packages]
  );

  const breakdown = useMemo(() => {
    if (!activePackage) {
      return {
        baseSubtotalJod: 0,
        privateSupplementJod: 0,
        addonsTotalJod: 0,
        totalJod: 0,
        perTravelerJod: 0
      };
    }
    return calculateEstimate(activePackage, { travelers, tier, style, addons });
  }, [activePackage, travelers, tier, style, addons]);

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleReset = () => {
    setPackageSlug(defaultSlug);
    setTravelers(2);
    setTier('boutique');
    setStyle('private');
    setAddons([]);
    setRestoredNotice(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const animatedTotalJod = useAnimatedValue(breakdown.totalJod);
  const animatedPerTravelerJod = useAnimatedValue(breakdown.perTravelerJod);

  if (!activePackage) return null;

  const discountPercent = getGroupDiscountPercent(travelers);
  const packageOptions = useMemo(
    () =>
      packages.map((item) => ({
        value: item.slug,
        label: `${item.title} (${formatInteger(item.days, locale)} ${ui.packages.daysUnit})`,
        hint: formatJod(item.startingPriceJod, locale)
      })),
    [locale, packages, ui.packages.daysUnit]
  );

  const contactHref = buildContactPrefillUrl(
    locale,
    { packageSlug: activePackage.slug, travelers, tier, style, addons },
    breakdown.totalJod
  );

  const whatsappHref = buildInquiryWhatsAppHref({
    locale,
    packageTitle: activePackage.title,
    travelers,
    tier,
    style,
    addons,
    estimateJod: breakdown.totalJod
  });

  return (
    <div
      id="estimator"
      className="surface-light border-obsidian/15 bg-dune text-obsidian rounded-2xl border p-6 sm:p-8 lg:p-10"
    >
      <div className="border-obsidian/12 flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="bg-teal text-chalk inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-semibold">
            {ui.demo.badge}
          </span>
          <h2 className="font-display text-obsidian mt-3 text-2xl font-semibold sm:text-3xl">
            {ui.estimator.heading}
          </h2>
          <p className="text-ink-muted mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">
            {ui.estimator.subheading}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="border-obsidian/25 text-obsidian hover:bg-obsidian hover:text-chalk inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border px-4 py-2 text-xs font-semibold transition-colors"
        >
          {ui.estimator.resetCta}
        </button>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-7 lg:col-span-7">
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-12">
            <div className="min-w-0 sm:col-span-8">
              <label
                id={`${selectId}-label`}
                htmlFor={selectId}
                className="text-obsidian block text-sm font-semibold"
              >
                {ui.estimator.packageLabel}
              </label>
              <CustomSelect
                id={selectId}
                labelId={`${selectId}-label`}
                value={activePackage.slug}
                options={packageOptions}
                onChange={setPackageSlug}
                className="mt-2"
              />
            </div>

            <div className="min-w-0 sm:col-span-4">
              <span className="text-obsidian block text-sm font-semibold">
                {ui.estimator.travelersLabel}
              </span>
              <div className="border-obsidian/25 bg-chalk mt-2 flex min-h-12 items-center justify-between rounded-lg border px-2">
                <button
                  type="button"
                  aria-label={ui.estimator.decreaseTravelers}
                  onClick={() => setTravelers((count) => clampTravelers(count - 1))}
                  disabled={travelers <= 1}
                  className="text-obsidian hover:bg-sandstone disabled:text-ink-muted/40 inline-flex h-10 w-10 items-center justify-center rounded text-lg font-bold transition-colors disabled:cursor-not-allowed"
                >
                  −
                </button>
                <span
                  aria-live="polite"
                  className="text-obsidian min-w-8 text-center text-base font-semibold tabular-nums"
                >
                  {formatInteger(travelers, locale)}
                </span>
                <button
                  type="button"
                  aria-label={ui.estimator.increaseTravelers}
                  onClick={() => setTravelers((count) => clampTravelers(count + 1))}
                  disabled={travelers >= 12}
                  className="text-obsidian hover:bg-sandstone disabled:text-ink-muted/40 inline-flex h-10 w-10 items-center justify-center rounded text-lg font-bold transition-colors disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <fieldset>
            <legend className="text-obsidian text-sm font-semibold">
              {ui.estimator.accommodationLabel}
            </legend>
            <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
              {ACCOMMODATION_TIERS.map((tierOption) => {
                const isSelected = tier === tierOption;
                const copy = ui.estimator.tiers[tierOption];
                const inputId = `${baseId}-tier-${tierOption}`;
                const multiplier = TIER_MULTIPLIER[tierOption];
                const tierPerPersonJod = roundFils(activePackage.startingPriceJod * multiplier);
                const upliftPercent = Math.round((multiplier - 1) * 100);
                const deltaPerPersonJod = roundFils(
                  tierPerPersonJod - activePackage.startingPriceJod
                );
                return (
                  <div
                    key={tierOption}
                    data-testid={`tier-card-${tierOption}`}
                    className={`relative flex min-h-12 items-start gap-2.5 rounded-lg border p-3.5 transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.99] ${
                      isSelected
                        ? 'border-ochre bg-ochre/10 ring-ochre ring-1'
                        : 'border-obsidian/15 bg-chalk/75 hover:border-obsidian/35'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="radio"
                      name={`${baseId}-accommodation-tier`}
                      value={tierOption}
                      checked={isSelected}
                      onChange={() => setTier(tierOption)}
                      className="accent-ochre relative z-10 mt-1 h-4 w-4 shrink-0"
                    />
                    <label
                      htmlFor={inputId}
                      className="block w-full cursor-pointer after:absolute after:inset-0"
                    >
                      <span className="text-obsidian block text-sm font-semibold">
                        {copy.label}
                      </span>
                      <span className="bg-ochre/10 text-ochre mt-1.5 inline-flex flex-wrap items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold tabular-nums">
                        {upliftPercent === 0 ? (
                          <span>
                            {ui.estimator.baseRateTag} ·{' '}
                            <bdi dir="ltr">{formatJod(tierPerPersonJod, locale)}</bdi> /{' '}
                            {ui.estimator.perPersonUnit}
                          </span>
                        ) : (
                          <span>
                            <bdi dir="ltr">+{formatInteger(upliftPercent, locale)}%</bdi> (
                            <bdi dir="ltr">+{formatJod(deltaPerPersonJod, locale)}</bdi> /{' '}
                            {ui.estimator.perPersonUnit})
                          </span>
                        )}
                      </span>
                      <span className="text-ink-muted mt-1.5 block text-xs leading-relaxed">
                        {copy.detail}
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-obsidian text-sm font-semibold">
              {ui.estimator.guideStyleLabel}
            </legend>
            <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
              {GUIDE_STYLES.map((styleOption) => {
                const isSelected = style === styleOption;
                const copy = ui.estimator.styles[styleOption];
                const inputId = `${baseId}-style-${styleOption}`;
                const privateTotalJod = roundFils(PRIVATE_GUIDE_DAILY_JOD * activePackage.days);
                return (
                  <div
                    key={styleOption}
                    data-testid={`style-card-${styleOption}`}
                    className={`relative flex min-h-12 items-start gap-2.5 rounded-lg border p-3.5 transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.99] ${
                      isSelected
                        ? 'border-ochre bg-ochre/10 ring-ochre ring-1'
                        : 'border-obsidian/15 bg-chalk/75 hover:border-obsidian/35'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="radio"
                      name={`${baseId}-guide-style`}
                      value={styleOption}
                      checked={isSelected}
                      onChange={() => setStyle(styleOption)}
                      className="accent-ochre relative z-10 mt-1 h-4 w-4 shrink-0"
                    />
                    <label
                      htmlFor={inputId}
                      className="block w-full cursor-pointer after:absolute after:inset-0"
                    >
                      <span className="text-obsidian block text-sm font-semibold">
                        {copy.label}
                      </span>
                      <span className="bg-ochre/10 text-ochre mt-1.5 inline-flex flex-wrap items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold tabular-nums">
                        {styleOption === 'shared' ? (
                          <span>
                            {ui.estimator.includedLabel} (
                            <bdi dir="ltr">{formatJod(0, locale)}</bdi>)
                          </span>
                        ) : (
                          <span>
                            <bdi dir="ltr">+{formatJod(PRIVATE_GUIDE_DAILY_JOD, locale)}</bdi> /{' '}
                            {ui.estimator.perDayUnit} (
                            <bdi dir="ltr">+{formatJod(privateTotalJod, locale)}</bdi> /{' '}
                            {ui.estimator.perGroupUnit})
                          </span>
                        )}
                      </span>
                      <span className="text-ink-muted mt-1.5 block text-xs leading-relaxed">
                        {copy.detail}
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-obsidian text-sm font-semibold">
              {ui.estimator.addonsLabel}
            </legend>
            <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
              {ADDON_IDS.map((addonId) => {
                const checked = addons.includes(addonId);
                const copy = ui.estimator.addons[addonId];
                const rate = ADDON_RATES[addonId];
                const inputId = `${baseId}-addon-${addonId}`;
                return (
                  <div
                    key={addonId}
                    className={`relative flex min-h-12 items-start gap-2.5 rounded-lg border p-3.5 transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.99] ${
                      checked
                        ? 'border-ochre bg-ochre/10 ring-ochre ring-1'
                        : 'border-obsidian/15 bg-chalk/75 hover:border-obsidian/35'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addonId)}
                      className="accent-ochre relative z-10 mt-1 h-4 w-4 shrink-0"
                    />
                    <label
                      htmlFor={inputId}
                      className="block w-full cursor-pointer after:absolute after:inset-0"
                    >
                      <span className="flex flex-wrap items-baseline justify-between gap-1">
                        <span className="text-obsidian text-sm font-semibold">{copy.label}</span>
                        <span className="text-ochre text-xs font-semibold tabular-nums">
                          <bdi dir="ltr">+{formatJod(rate.amountJod, locale)}</bdi>
                        </span>
                      </span>
                      <span className="text-ink-muted mt-1 block text-xs leading-relaxed">
                        {copy.detail}
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="bg-obsidian text-chalk rounded-xl p-6 sm:p-7">
            <p className="text-gold text-xs font-semibold">{activePackage.title}</p>
            <p className="text-sandstone/85 mt-1 text-xs">
              {ui.estimator.durationLabel}: {formatInteger(activePackage.days, locale)}{' '}
              {ui.packages.daysUnit} / {formatInteger(activePackage.nights, locale)}{' '}
              {ui.packages.nightsUnit}
            </p>

            <dl
              className="border-chalk/12 mt-5 space-y-2 border-t pt-4 text-xs sm:text-sm"
              data-testid="estimator-breakdown"
            >
              <div className="flex items-center justify-between gap-3">
                <dt className="text-sandstone/85">{ui.estimator.baseStayLabel}</dt>
                <dd className="text-chalk font-semibold tabular-nums">
                  <bdi dir="ltr">{formatJod(breakdown.baseSubtotalJod, locale)}</bdi>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-sandstone/85">{ui.estimator.privateGuideLabel}</dt>
                <dd className="text-chalk font-semibold tabular-nums">
                  {breakdown.privateSupplementJod > 0 ? (
                    <bdi dir="ltr">+{formatJod(breakdown.privateSupplementJod, locale)}</bdi>
                  ) : (
                    ui.estimator.includedLabel
                  )}
                </dd>
              </div>
              {breakdown.addonsTotalJod > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-sandstone/85">{ui.estimator.addonsTotalLabel}</dt>
                  <dd className="text-chalk font-semibold tabular-nums">
                    <bdi dir="ltr">+{formatJod(breakdown.addonsTotalJod, locale)}</bdi>
                  </dd>
                </div>
              )}
              {discountPercent > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-gold">{ui.estimator.groupDiscountLabel}</dt>
                  <dd className="text-gold font-semibold tabular-nums">
                    <bdi dir="ltr">−{formatInteger(discountPercent, locale)}%</bdi>
                  </dd>
                </div>
              )}
            </dl>

            <div className="border-chalk/12 mt-4 border-y py-5" aria-live="polite">
              <p className="text-sandstone/80 text-xs">{ui.estimator.estimatedTotalLabel}</p>
              <p
                data-testid="estimator-total"
                className="font-display text-chalk mt-1 text-3xl font-semibold tabular-nums transition-transform duration-200 sm:text-4xl"
              >
                <bdi dir="ltr">{formatJod(animatedTotalJod, locale)}</bdi>
              </p>

              <p className="text-sandstone mt-3 flex items-center justify-between text-xs sm:text-sm">
                <span>{ui.estimator.perTravelerLabel}</span>
                <strong className="text-gold tabular-nums">
                  <bdi dir="ltr">{formatJod(animatedPerTravelerJod, locale)}</bdi>
                </strong>
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                data-testid="estimator-contact-cta"
                href={contactHref}
                className="bg-ochre text-chalk hover:bg-ochre-hover inline-flex min-h-12 w-full items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
              >
                {ui.estimator.contactCta}
              </a>

              <a
                data-testid="estimator-whatsapp-cta"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border-gold/45 text-gold hover:bg-gold hover:text-obsidian inline-flex min-h-12 w-full items-center justify-center rounded-md border px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
              >
                {ui.estimator.whatsappCta}
              </a>
            </div>

            <p className="text-sandstone/75 mt-5 text-xs leading-relaxed">
              {ui.demo.estimatorNote}
            </p>
            {restoredNotice && (
              <p className="text-gold/90 mt-2 text-xs">{ui.estimator.savedNotice}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
