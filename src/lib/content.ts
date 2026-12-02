import { getCollection, type CollectionEntry } from 'astro:content';
import type { DestinationSlug } from '@/content.config';
import type { Locale } from '@/i18n/ui';

export type DestinationEntry = CollectionEntry<'destinations'>;
export type PackageEntry = CollectionEntry<'packages'>;

export async function getDestinationsByLocale(locale: Locale): Promise<DestinationEntry[]> {
  const entries = await getCollection('destinations', (entry) => entry.data.locale === locale);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getDestinationBySlug(
  locale: Locale,
  slug: DestinationSlug
): Promise<DestinationEntry | undefined> {
  const entries = await getDestinationsByLocale(locale);
  return entries.find((entry) => entry.data.routeSlug === slug);
}

export async function getPackagesByLocale(locale: Locale): Promise<PackageEntry[]> {
  const entries = await getCollection('packages', (entry) => entry.data.locale === locale);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getPackageBySlug(
  locale: Locale,
  slug: string
): Promise<PackageEntry | undefined> {
  const entries = await getPackagesByLocale(locale);
  return entries.find((entry) => entry.data.routeSlug === slug);
}

export async function getPackagesForDestination(
  locale: Locale,
  destinationSlug: DestinationSlug
): Promise<PackageEntry[]> {
  const entries = await getPackagesByLocale(locale);
  return entries.filter((entry) => entry.data.destinations.includes(destinationSlug));
}
