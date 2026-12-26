import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// If you change a field here, change it in public/admin/config.yml too.

// The editor can save an empty field as '' or null; treat both as "not filled in".
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), schema.optional());

// One Markdown file per project and language: src/content/projects/<lang>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '{en,id}/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.enum(['analysis', 'app']),
    year: z.number(),
    context: z.string(),
    tools: z.array(z.string()).default([]),
    repo: optional(z.url()),
    live: optional(z.url()),
    chart: optional(z.enum(['silhouette'])),
    order: optional(z.number()),
    noticeTitle: optional(z.string()),
    noticeText: optional(z.string()),
    draft: z.boolean().default(false),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: '{en,id}/home.json', base: './src/content/pages' }),
  schema: z.object({
    question: z.string(),
    lead: z.string(),
    caption: z.string(),
    chartTitle: z.string(),
    chartText: z.string(),
    groupsTitle: z.string(),
    cards: z.array(z.object({ title: z.string(), figure: optional(z.string()), text: z.string() })).length(3),
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: '{en,id}/contact.json', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), text: z.string() }),
});

// About stays off the site until `short` is filled in.
const about = defineCollection({
  loader: glob({ pattern: '{en,id}/about.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), short: z.string().nullish().transform((v) => v?.trim() ?? '') }),
});

export const collections = { projects, home, contact, about };
