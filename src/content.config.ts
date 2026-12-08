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
      // main = hetpannekoekenhuisje.nl/verhalen/, scheveningen/noordwijk = /tips/ on that location site
      site: z.enum(['main', 'scheveningen', 'noordwijk']).default('main'),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
      recipe: z.object({
        yield: z.string(), prepTime: z.string(), cookTime: z.string(), totalTime: z.string(),
        ingredients: z.array(z.string()), steps: z.array(z.string()), keywords: z.string(),
      }).optional(),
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
