import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    module: z.number(),
    lesson: z.number(),
    slug: z.string(),
    language: z.enum(['ar', 'en']),
    status: z.enum(['draft', 'planned', 'published', 'updated']),
    duration: z.string().optional(),
    youtubeId: z.string().optional(),
    githubUrl: z.string().optional(),
    description: z.string(),
    prereq: z.string().optional(),
    interactive: z.enum(['terminal']).optional(),
    quiz: z
      .array(
        z
          .object({
            q: z.string(),
            options: z.array(z.string()).min(2),
            answer: z.number().int().min(1),
            explain: z.string().optional(),
          })
          .refine((v) => v.answer <= v.options.length, {
            message: 'quiz answer index is larger than the number of options',
          })
      )
      .optional(),
  }),
});

export const collections = { lessons };
