import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    category: z.enum(['database-infra', 'analytics-bi']),
    kind: z.enum(['case-study', 'project']),
    date: z.string(),
    period: z.string(),
    periodEn: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    techStack: z.array(z.string()),
    image: z.string().optional(),
    externalUrl: z.string().optional(),
    externalLabel: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    highlightsEn: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
