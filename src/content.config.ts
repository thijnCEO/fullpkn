import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const verhalen = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/verhalen' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string().max(60),
      description: z.string().min(70).max(160),
      kicker: z.string(),
      image: image(),
      imageAlt: z.string().min(5),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      order: z.number(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(50).max(160),
    updated: z.coerce.date(),
    order: z.number(),
  }),
});

export const collections = { verhalen, legal };
