import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    coverImage: z.string().default(''),
    coverAlt: z.string().default(''),
    tags: z.array(z.string()).default([]),
    category: z.string().default('Security'),
    draft: z.boolean().default(false),
    series: z
      .object({
        name: z.string(),
        part: z.number(),
        total: z.number(),
      })
      .optional(),
    author: z
      .object({
        name: z.string().default('Harsh Kumar'),
        avatar: z.string().default('/images/harsh-avatar.jpg'),
      })
      .default({}),
  }),
});

export const collections = { blog };
