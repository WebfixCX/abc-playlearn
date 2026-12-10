import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const image = z.object({
  sm: z.string(),
  lg: z.string(),
  w: z.number(),
  h: z.number(),
  smw: z.number(),
});

// Posts migrated from the old WordPress blog (2018–2020). See scripts/import-old-site.mjs.
const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.enum(["pl", "en"]),
    oldSlug: z.string(),
    excerpt: z.string(),
    images: z.array(image),
    media: z.array(z.object({ type: z.enum(["video", "audio"]), src: z.string(), poster: z.string().optional() })),
  }),
});

export const collections = { posts };
