import {
  AGENCY_CONTACT,
  DEFAULT_LOCALE,
  LOCALES,
  UI_DICTIONARY,
  type Locale,
  type UiDictionary
} from './ui';

export function isValidLocale(value: string | undefined): value is Locale {
  return value === 'ar' || value === 'en';
}

export function resolveLocale(value: string | undefined): Locale {
  return isValidLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDir(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}

export function getUi(locale: Locale): UiDictionary {
  return UI_DICTIONARY[locale];
}

export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && LOCALES.includes(segments[0] as Locale)) {
    const rest = segments.slice(1).join('/');
    return localePath(targetLocale, rest);
  }
  return localePath(targetLocale);
}

export function formatJod(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-JO' : 'en-JO', {
    style: 'currency',
    currency: 'JOD',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
    numberingSystem: 'latn'
  }).format(amount);
}

export function formatInteger(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-JO' : 'en-JO', {
    maximumFractionDigits: 0,
    numberingSystem: 'latn'
  }).format(value);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${AGENCY_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
