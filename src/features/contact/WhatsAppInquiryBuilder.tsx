import { useEffect, useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import type { Locale } from '@/i18n/ui';
import { buildWhatsAppUrl, formatInteger, formatJod, getUi } from '@/i18n/utils';
import { CustomSelect } from '@/features/ui/CustomSelect';
import { FutureDatePicker, isValidFutureDate } from '@/features/ui/FutureDatePicker';
import {
  ACCOMMODATION_TIERS,
  ADDON_IDS,
  GUIDE_STYLES,
  PRIVATE_GUIDE_DAILY_JOD,
  TIER_MULTIPLIER,
  calculateEstimate,
  clampTravelers,
  composeInquiryMessage,
  roundFils,
  type AccommodationTier,
  type AddonId,
  type EstimatorPackageOption,
  type GuideStyle
} from '@/features/estimator/pricing';

interface WhatsAppInquiryBuilderProps {
  locale: Locale;
  packages: EstimatorPackageOption[];
}

interface InquiryErrors {
  guestName?: string;
  travelDate?: string;
}

export function WhatsAppInquiryBuilder({ locale, packages }: WhatsAppInquiryBuilderProps) {
  const ui = getUi(locale);
  const nameId = useId();
  const dateId = useId();
  const packageId = useId();
  const travelersId = useId();
  const tierId = useId();
  const styleId = useId();
  const notesId = useId();

  const nameInputRef = useRef<HTMLInputElement>(null);
  const dateTriggerRef = useRef<HTMLButtonElement>(null);

  const defaultPkg = packages[0];

  const [packageSlug, setPackageSlug] = useState<string>(defaultPkg?.slug ?? 'classic-jordan');
  const [travelers, setTravelers] = useState<number>(2);
  const [tier, setTier] = useState<AccommodationTier>('boutique');
  const [style, setStyle] = useState<GuideStyle>('private');
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [overrideEstimate, setOverrideEstimate] = useState<number | null>(null);
  const [guestName, setGuestName] = useState<string>('');
  const [travelDate, setTravelDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [errors, setErrors] = useState<InquiryErrors>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramPkg = params.get('package');
    if (paramPkg && packages.some((item) => item.slug === paramPkg)) {
      setPackageSlug(paramPkg);
    }

    const paramTravelers = params.get('travelers');
    if (paramTravelers) {
      setTravelers(clampTravelers(Number(paramTravelers)));
    }

    const paramTier = params.get('tier') as AccommodationTier | null;
    if (paramTier && ACCOMMODATION_TIERS.includes(paramTier)) {
      setTier(paramTier);
    }

    const paramStyle = params.get('style') as GuideStyle | null;
    if (paramStyle && GUIDE_STYLES.includes(paramStyle)) {
      setStyle(paramStyle);
    }

    const paramAddons = params.get('addons');
    if (paramAddons) {
      const valid = paramAddons
        .split(',')
        .filter((id): id is AddonId => ADDON_IDS.includes(id as AddonId));
      setAddons(valid);
    }

    const paramEstimate = params.get('estimate');
    if (paramEstimate) {
      const parsed = Number(paramEstimate);
      if (Number.isFinite(parsed) && parsed > 0) {
        setOverrideEstimate(parsed);
      }
    }

    const paramDate = params.get('date');
    if (paramDate && isValidFutureDate(paramDate)) {
      setTravelDate(paramDate);
    }
  }, [packages]);

  const activePackage = useMemo(
    () => packages.find((item) => item.slug === packageSlug) ?? packages[0],
    [packageSlug, packages]
  );

  const computedEstimate = useMemo(() => {
    if (!activePackage) return 0;
    return calculateEstimate(activePackage, { travelers, tier, style, addons }).totalJod;
  }, [activePackage, travelers, tier, style, addons]);

  const displayEstimate = overrideEstimate ?? computedEstimate;

  const packageOptions = useMemo(
    () =>
      packages.map((item) => ({
        value: item.slug,
        label: `${item.title} (${formatInteger(item.days, locale)} ${ui.packages.daysUnit})`,
        hint: formatJod(item.startingPriceJod, locale)
      })),
    [locale, packages, ui.packages.daysUnit]
  );

  const tierOptions = useMemo(() => {
    const baseRate = activePackage?.startingPriceJod ?? 0;
    return ACCOMMODATION_TIERS.map((tierOption) => {
      const multiplier = TIER_MULTIPLIER[tierOption];
      const upliftPercent = Math.round((multiplier - 1) * 100);
      const tierPerPersonJod = roundFils(baseRate * multiplier);
      const deltaJod = roundFils(tierPerPersonJod - baseRate);
      return {
        value: tierOption,
        label: ui.estimator.tiers[tierOption].label,
        hint:
          upliftPercent === 0
            ? `${ui.estimator.baseRateTag} · ${formatJod(tierPerPersonJod, locale)}`
            : `+${formatInteger(upliftPercent, locale)}% (+${formatJod(deltaJod, locale)}/${ui.estimator.perPersonUnit})`
      };
    });
  }, [activePackage, locale, ui.estimator]);

  const styleOptions = useMemo(() => {
    const days = activePackage?.days ?? 1;
    const privateTotalJod = roundFils(PRIVATE_GUIDE_DAILY_JOD * days);
    return GUIDE_STYLES.map((styleOption) => ({
      value: styleOption,
      label: ui.estimator.styles[styleOption].label,
      hint:
        styleOption === 'shared'
          ? `${ui.estimator.includedLabel} (${formatJod(0, locale)})`
          : `+${formatJod(PRIVATE_GUIDE_DAILY_JOD, locale)}/${ui.estimator.perDayUnit} (+${formatJod(privateTotalJod, locale)})`
    }));
  }, [activePackage, locale, ui.estimator]);

  const messageText = useMemo(() => {
    if (!activePackage) return '';
    return composeInquiryMessage({
      locale,
      packageTitle: activePackage.title,
      travelers,
      tier,
      style,
      addons,
      estimateJod: displayEstimate,
      guestName: guestName.trim() || undefined,
      travelDate: travelDate || undefined,
      notes: notes.trim() || undefined
    });
  }, [
    activePackage,
    locale,
    travelers,
    tier,
    style,
    addons,
    displayEstimate,
    guestName,
    travelDate,
    notes
  ]);

  const whatsappHref = useMemo(() => buildWhatsAppUrl(messageText), [messageText]);

  const validateFields = (): boolean => {
    const nextErrors: InquiryErrors = {};
    if (!guestName.trim()) {
      nextErrors.guestName = ui.contact.nameRequiredError;
    }
    if (travelDate && !isValidFutureDate(travelDate)) {
      nextErrors.travelDate = ui.contact.datePastError;
    }

    if (nextErrors.guestName || nextErrors.travelDate) {
      setErrors(nextErrors);
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const target = nextErrors.guestName ? nameInputRef.current : dateTriggerRef.current;
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      }
      return false;
    }

    setErrors({});
    return true;
  };

  const handleWhatsAppClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      event.preventDefault();
    }
  };

  const handleCopy = async () => {
    if (!validateFields()) return;
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  if (!activePackage) return null;

  const hasValidationErrors = Boolean(errors.guestName || errors.travelDate);

  return (
    <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
      <div
        data-testid="contact-builder-card"
        className="surface-light border-obsidian/15 bg-sandstone/45 text-obsidian w-full max-w-full min-w-0 rounded-2xl border p-5 sm:p-8 lg:col-span-7"
      >
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          {ui.contact.builderHeading}
        </h2>
        <p className="border-teal/30 bg-teal/10 text-obsidian mt-3 rounded-md border px-3.5 py-2.5 text-xs leading-relaxed font-medium">
          {ui.demo.contactNote}
        </p>

        {hasValidationErrors && (
          <p
            role="alert"
            data-testid="contact-validation-banner"
            className="mt-4 rounded-lg border border-red-700/40 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800"
          >
            {ui.contact.validationBanner}
          </p>
        )}

        <div className="mt-6 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={nameId} className="text-obsidian block text-sm font-semibold">
                {ui.contact.nameLabel}{' '}
                <span aria-hidden="true" className="text-red-800">
                  *
                </span>
              </label>
              <span className="text-xs font-semibold text-red-800">{ui.contact.requiredBadge}</span>
            </div>
            <input
              ref={nameInputRef}
              id={nameId}
              type="text"
              required
              aria-required="true"
              aria-invalid={errors.guestName ? true : undefined}
              aria-describedby={errors.guestName ? `${nameId}-error` : undefined}
              value={guestName}
              onChange={(event) => {
                const nextValue = event.target.value;
                setGuestName(nextValue);
                if (errors.guestName && nextValue.trim()) {
                  setErrors((prev) => ({ ...prev, guestName: undefined }));
                }
              }}
              placeholder={ui.contact.namePlaceholder}
              className={`bg-chalk text-obsidian placeholder:text-ink-muted/65 mt-2 block min-h-12 w-full min-w-0 rounded-lg border px-3.5 py-2.5 text-base transition-[border-color,box-shadow] duration-200 focus:outline-none sm:text-sm ${
                errors.guestName
                  ? 'border-red-700 ring-2 ring-red-700/25'
                  : 'border-obsidian/25 focus-visible:border-ochre focus-visible:ring-ochre/25 focus-visible:ring-2'
              }`}
            />
            {errors.guestName && (
              <p
                id={`${nameId}-error`}
                data-testid="name-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-red-800"
              >
                {errors.guestName}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <label
                id={`${dateId}-label`}
                htmlFor={dateId}
                className="text-obsidian block text-sm font-semibold"
              >
                {ui.contact.dateLabel}
              </label>
              <span className="text-ink-muted text-xs">{ui.contact.optionalBadge}</span>
            </div>
            <FutureDatePicker
              id={dateId}
              labelId={`${dateId}-label`}
              locale={locale}
              value={travelDate}
              onChange={(nextIso) => {
                setTravelDate(nextIso);
                if (errors.travelDate && (!nextIso || isValidFutureDate(nextIso))) {
                  setErrors((prev) => ({ ...prev, travelDate: undefined }));
                }
              }}
              placeholder={ui.contact.datePlaceholder}
              prevMonthLabel={ui.contact.datePrevMonth}
              nextMonthLabel={ui.contact.dateNextMonth}
              clearLabel={ui.contact.dateClearLabel}
              yearLabel={ui.contact.dateYearLabel}
              monthLabel={ui.contact.dateMonthLabel}
              invalid={Boolean(errors.travelDate)}
              describedBy={errors.travelDate ? `${dateId}-error` : `${dateId}-hint`}
              triggerRef={dateTriggerRef}
              className="mt-2"
            />
            {errors.travelDate ? (
              <p
                id={`${dateId}-error`}
                data-testid="date-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-red-800"
              >
                {errors.travelDate}
              </p>
            ) : (
              <p id={`${dateId}-hint`} className="text-ink-muted mt-1.5 text-xs">
                {ui.contact.dateFutureHint}
              </p>
            )}
          </div>

          <div className="min-w-0 sm:col-span-2">
            <label
              id={`${packageId}-label`}
              htmlFor={packageId}
              className="text-obsidian block text-sm font-semibold"
            >
              {ui.contact.packageLabel}
            </label>
            <CustomSelect
              id={packageId}
              labelId={`${packageId}-label`}
              value={activePackage.slug}
              options={packageOptions}
              onChange={(nextSlug) => {
                setPackageSlug(nextSlug);
                setOverrideEstimate(null);
              }}
              className="mt-2"
            />
          </div>

          <div className="min-w-0">
            <label htmlFor={travelersId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.travelersLabel}
            </label>
            <input
              id={travelersId}
              type="number"
              min={1}
              max={12}
              value={travelers}
              onChange={(event) => {
                setTravelers(clampTravelers(Number(event.target.value)));
                setOverrideEstimate(null);
              }}
              className="border-obsidian/25 bg-chalk text-obsidian focus-visible:border-ochre focus-visible:ring-ochre/25 mt-2 block min-h-12 w-full min-w-0 rounded-lg border px-3.5 py-2.5 text-base tabular-nums transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 sm:text-sm"
            />
          </div>

          <div className="min-w-0">
            <label
              id={`${tierId}-label`}
              htmlFor={tierId}
              className="text-obsidian block text-sm font-semibold"
            >
              {ui.contact.tierLabel}
            </label>
            <CustomSelect
              id={tierId}
              labelId={`${tierId}-label`}
              value={tier}
              options={tierOptions}
              onChange={(nextTier) => {
                setTier(nextTier);
                setOverrideEstimate(null);
              }}
              className="mt-2"
            />
          </div>

          <div className="min-w-0">
            <label
              id={`${styleId}-label`}
              htmlFor={styleId}
              className="text-obsidian block text-sm font-semibold"
            >
              {ui.contact.styleLabel}
            </label>
            <CustomSelect
              id={styleId}
              labelId={`${styleId}-label`}
              value={style}
              options={styleOptions}
              onChange={(nextStyle) => {
                setStyle(nextStyle);
                setOverrideEstimate(null);
              }}
              className="mt-2"
            />
          </div>

          <div className="min-w-0">
            <span className="text-obsidian block text-sm font-semibold">
              {ui.contact.estimateLabel}
            </span>
            <p className="border-obsidian/15 bg-dune text-obsidian mt-2 flex min-h-12 w-full min-w-0 items-center rounded-lg border px-3.5 py-2.5 text-sm font-semibold tabular-nums">
              <bdi dir="ltr">{formatJod(displayEstimate, locale)}</bdi>
            </p>
          </div>

          <div className="min-w-0 sm:col-span-2">
            <label htmlFor={notesId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.notesLabel}
            </label>
            <textarea
              id={notesId}
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={ui.contact.notesPlaceholder}
              className="border-obsidian/25 bg-chalk text-obsidian placeholder:text-ink-muted/65 focus-visible:border-ochre focus-visible:ring-ochre/25 mt-2 block w-full min-w-0 rounded-lg border px-3.5 py-2.5 text-base transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 sm:text-sm"
            />
          </div>
        </div>
      </div>

      <div
        data-testid="contact-preview-card"
        className="bg-obsidian text-chalk flex w-full max-w-full min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-8 lg:col-span-5"
      >
        <div className="min-w-0">
          <h2 className="font-display text-gold text-2xl font-semibold">
            {ui.contact.previewHeading}
          </h2>
          <pre
            data-testid="whatsapp-message-preview"
            className="border-chalk/15 bg-obsidian-soft text-sandstone mt-4 max-w-full overflow-x-auto rounded-xl border p-4 font-sans text-sm leading-relaxed break-words whitespace-pre-wrap"
          >
            {messageText}
          </pre>
        </div>

        <div className="mt-6 space-y-3">
          <a
            data-testid="contact-whatsapp-link"
            href={whatsappHref}
            onClick={handleWhatsAppClick}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ochre text-chalk hover:bg-ochre-hover inline-flex min-h-12 w-full items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-colors"
          >
            {ui.contact.whatsappBtn}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="border-gold/45 text-gold hover:bg-gold hover:text-obsidian inline-flex min-h-12 w-full items-center justify-center rounded-md border px-5 py-3 text-sm font-semibold transition-colors"
          >
            {ui.contact.copyBtn}
          </button>

          <p role="status" aria-live="polite" className="text-gold min-h-5 text-center text-xs">
            {copied ? ui.contact.copiedStatus : ''}
          </p>
        </div>
      </div>
    </div>
  );
}
