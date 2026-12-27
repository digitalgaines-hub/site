import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// status "published" + url     = article hosted elsewhere, links out
// status "published" + no url  = post written here, gets its own page at /notes/<file name>/
// status "in-progress"         = teaser only, no page
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string(),
      status: z.enum(['published', 'in-progress']),
      date: z.coerce.date().optional(),
      outlet: z.string().optional(),
      url: z.string().url().optional(),
      order: z.number().default(0),
    })
    .refine((n) => n.status !== 'published' || n.date, 'published notes need a date'),
});

export const collections = { notes };
