import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// With `url`    = work hosted elsewhere, links out.
// Without `url` = written here, gets its own page at /notes/<file name>/.
// `draft: true` = shown only when the site is built with SHOW_DRAFTS=1, never on the live site.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
      type: z.string().default('Article'),
      source: z.string().default('digitalgaines.com'),
      url: z.string().url().optional(),
      question: z.string().optional(), // closing question to the reader
      discuss: z.string().url().optional(), // the matching LinkedIn post, not the profile
      image: z.string().optional(), // 1200x630 social preview, for example /og/my-post.jpg
    })
    .refine((n) => n.url || n.draft || (n.question && n.discuss && n.image), 'a published note needs question, discuss and image'),
});

export const collections = { notes };
