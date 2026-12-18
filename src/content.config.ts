import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { getExamData } from './data/exam';

const examples = defineCollection({
  loader: glob({ base: './src/content/examples', pattern: '**/*.md' }),
});

const [first, ...rest] = getExamData().modules;
const text = z.string().trim().min(1);
const knowledge = defineCollection({
  loader: glob({ base: './src/content/knowledge', pattern: '*/*.md' }),
  schema: z.object({
    title: text,
    summary: text,
    module: z.enum([first, ...rest]),
    order: z.number().int().positive(),
    tags: z.array(text).min(1),
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    updated: z.coerce.date(),
    related: z.array(text).default([]),
    source: z.string().optional(),
    demo: z.enum(['domain', 'limit', 'cancel', 'continuity', 'secant', 'rules',
      'chain', 'primitive', 'substitution', 'accumulation']).optional(),
  }),
});

const exercises = defineCollection({
  loader: glob({ base: './src/content/exercises', pattern: '*.md' }),
  schema: z.object({
    question: text,
    card: text,
    module: z.enum([first, ...rest]),
    tags: z.array(text).min(1),
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    options: z.array(text).length(4).refine(items => new Set(items).size === 4, '选项重复'),
    answer: z.number().int().min(0).max(3),
    explanation: text,
    source: text.optional(),
  }),
});

const formulas = defineCollection({
  loader: glob({ base: './src/content/formulas', pattern: '*.md' }),
  schema: z.object({
    module: z.enum([first, ...rest]),
    title: text,
    formula: text,
    condition: text,
    pitfall: text,
    order: z.number().int().positive(),
    card: text.optional(),
  }),
});

const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '*.md' }),
  schema: z.object({
    title: text,
    topic: text,
    summary: text,
    tags: z.array(text).min(1),
    order: z.number().int().positive(),
    updated: z.coerce.date(),
    action: z.object({ title: text, href: text.regex(/^\/(?!\/)/) }),
    checks: z.array(z.object({
      section: text,
      question: text,
      options: z.array(text).length(3).refine(items => new Set(items).size === 3, '自查选项重复'),
      answer: z.number().int().min(0).max(2),
      explanation: text,
    })).min(1).optional(),
  }),
});

export const collections = { examples, knowledge, exercises, formulas, guides };
