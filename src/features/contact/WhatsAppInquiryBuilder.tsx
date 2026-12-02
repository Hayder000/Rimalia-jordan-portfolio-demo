import { useEffect, useId, useMemo, useState } from 'react';
import type { Locale } from '@/i18n/ui';
import { buildWhatsAppUrl, formatInteger, formatJod, getUi } from '@/i18n/utils';
import {
  ACCOMMODATION_TIERS,
  ADDON_IDS,
  GUIDE_STYLES,
  calculateEstimate,
  clampTravelers,
  composeInquiryMessage,
  type AccommodationTier,
  type AddonId,
  type EstimatorPackageOption,
  type GuideStyle
} from '@/features/estimator/pricing';

interface WhatsAppInquiryBuilderProps {
  locale: Locale;
  packages: EstimatorPackageOption[];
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  if (!activePackage) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="surface-light border-obsidian/15 bg-sandstone/45 text-obsidian rounded-2xl border p-6 sm:p-8 lg:col-span-7">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          {ui.contact.builderHeading}
        </h2>
        <p className="border-teal/30 bg-teal/10 text-obsidian mt-3 rounded-md border px-3.5 py-2.5 text-xs leading-relaxed font-medium">
          {ui.demo.contactNote}
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={nameId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.nameLabel}
            </label>
            <input
              id={nameId}
              type="text"
              value={guestName}
              onChange={(event) => setGuestName(event.target.value)}
              placeholder={ui.contact.namePlaceholder}
              className="border-obsidian/25 bg-chalk text-obsidian placeholder:text-ink-muted/65 mt-2 block min-h-12 w-full rounded-md border px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor={dateId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.dateLabel}
            </label>
            <input
              id={dateId}
              type="date"
              value={travelDate}
              onChange={(event) => setTravelDate(event.target.value)}
              className="border-obsidian/25 bg-chalk text-obsidian mt-2 block min-h-12 w-full rounded-md border px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={packageId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.packageLabel}
            </label>
            <select
              id={packageId}
              value={activePackage.slug}
              onChange={(event) => {
                setPackageSlug(event.target.value);
                setOverrideEstimate(null);
              }}
              className="border-obsidian/25 bg-chalk text-obsidian mt-2 block min-h-12 w-full rounded-md border px-3.5 py-2.5 text-sm font-medium"
            >
              {packages.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title} ({formatInteger(item.days, locale)} {ui.packages.daysUnit})
                </option>
              ))}
            </select>
          </div>

          <div>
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
              className="border-obsidian/25 bg-chalk text-obsidian mt-2 block min-h-12 w-full rounded-md border px-3.5 py-2.5 text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor={tierId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.tierLabel}
            </label>
            <select
              id={tierId}
              value={tier}
              onChange={(event) => {
                setTier(event.target.value as AccommodationTier);
                setOverrideEstimate(null);
              }}
              className="border-obsidian/25 bg-chalk text-obsidian mt-2 block min-h-12 w-full rounded-md border px-3.5 py-2.5 text-sm"
            >
              {ACCOMMODATION_TIERS.map((tierOption) => (
                <option key={tierOption} value={tierOption}>
                  {ui.estimator.tiers[tierOption].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={styleId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.styleLabel}
            </label>
            <select
              id={styleId}
              value={style}
              onChange={(event) => {
                setStyle(event.target.value as GuideStyle);
                setOverrideEstimate(null);
              }}
              className="border-obsidian/25 bg-chalk text-obsidian mt-2 block min-h-12 w-full rounded-md border px-3.5 py-2.5 text-sm"
            >
              {GUIDE_STYLES.map((styleOption) => (
                <option key={styleOption} value={styleOption}>
                  {ui.estimator.styles[styleOption].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="text-obsidian block text-sm font-semibold">
              {ui.contact.estimateLabel}
            </span>
            <p className="border-obsidian/15 bg-dune text-obsidian mt-2 flex min-h-12 items-center rounded-md border px-3.5 py-2.5 text-sm font-semibold tabular-nums">
              <bdi dir="ltr">{formatJod(displayEstimate, locale)}</bdi>
            </p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={notesId} className="text-obsidian block text-sm font-semibold">
              {ui.contact.notesLabel}
            </label>
            <textarea
              id={notesId}
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={ui.contact.notesPlaceholder}
              className="border-obsidian/25 bg-chalk text-obsidian placeholder:text-ink-muted/65 mt-2 block w-full rounded-md border px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-obsidian text-chalk flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
        <div>
          <h2 className="font-display text-gold text-2xl font-semibold">
            {ui.contact.previewHeading}
          </h2>
          <pre
            data-testid="whatsapp-message-preview"
            className="border-chalk/15 bg-obsidian-soft text-sandstone mt-4 rounded-xl border p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap"
          >
            {messageText}
          </pre>
        </div>

        <div className="mt-6 space-y-3">
          <a
            data-testid="contact-whatsapp-link"
            href={whatsappHref}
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
