import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    author: z.string().default("Machopo Team"),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** `src/l10n/posts.ts`. What isn't words is in the English alone. */
const translatedNews = defineCollection({
  loader: glob({
    pattern: "*/news/*.md",
    base: "./locales",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    of: z.string().optional(),
  }),
});

export const collections = { news, translatedNews };
