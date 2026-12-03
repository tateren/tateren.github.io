import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const blog = defineCollection({
  // 記事は content/blog/<slug>/index.md。id（= URL）はフォルダ名にする
  loader: glob({
    pattern: "*/index.md",
    base: "./content/blog",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
  }),
})

export const collections = { blog }
