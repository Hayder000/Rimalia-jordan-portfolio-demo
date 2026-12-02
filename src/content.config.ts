import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const DESTINATION_SLUGS = ['petra', 'wadi-rum', 'dead-sea', 'jerash', 'aqaba'] as const;
export type DestinationSlug = (typeof DESTINATION_SLUGS)[number];

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: ({ image }) =>
    z.object({
      routeSlug: z.enum(DESTINATION_SLUGS),
      locale: z.enum(['ar', 'en']),
      title: z.string(),
      subtitle: z.string(),
      summary: z.string(),
      region: z.string(),
      coordinates: z.string(),
      driveFromAmman: z.string(),
      bestSeason: z.string(),
      elevation: z.string(),
      order: z.number().int().min(1),
      heroImage: image(),
      heroAlt: z.string(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string()
          })
        )
        .min(1),
      highlights: z
        .array(
          z.object({
            title: z.string(),
            detail: z.string()
          })
        )
        .min(2),
      practicalTip: z.string()
    })
});

const packages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/packages' }),
  schema: ({ image }) =>
    z.object({
      routeSlug: z.string(),
      locale: z.enum(['ar', 'en']),
      title: z.string(),
      subtitle: z.string(),
      summary: z.string(),
      theme: z.enum(['signature', 'desert', 'heritage', 'coastal']),
      days: z.number().int().min(1),
      nights: z.number().int().min(1),
      startingPriceJod: z.number().positive(),
      destinations: z.array(z.enum(DESTINATION_SLUGS)).min(1),
      featured: z.boolean().default(false),
      order: z.number().int().min(1),
      heroImage: image(),
      heroAlt: z.string(),
      itinerary: z
        .array(
          z.object({
            day: z.number().int().min(1),
            title: z.string(),
            description: z.string(),
            overnight: z.string()
          })
        )
        .min(1),
      included: z.array(z.string()).min(2),
      excluded: z.array(z.string()).min(1)
    })
});

export const collections = { destinations, packages };
