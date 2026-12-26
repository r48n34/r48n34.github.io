import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { slug as githubSlug } from 'github-slugger'

function generateAstro4CompatibleId({ entry }: { entry: string }): string {
  const withoutFileExt = entry.replace(/\.(md|mdx)$/i, '')
  return withoutFileExt
    .split(/[\\/]/)
    .map(segment => githubSlug(segment))
    .join('/')
    .replace(/\/index$/, '')
}

const postsCollection = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.{md,mdx}',
    base: './src/content/posts',
    generateId: generateAstro4CompatibleId,
  }),
  schema: z.object({
    title: z.string(),
    published: z.date(),
    draft: z.boolean().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
    category: z.string().optional(),
    prevTitle: z.string().default(''),
    prevSlug: z.string().default(''),
    nextTitle: z.string().default(''),
    nextSlug: z.string().default(''),
  }),
})

const specCollection = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.{md,mdx}',
    base: './src/content/spec',
    generateId: generateAstro4CompatibleId,
  }),
})

export const collections = {
  posts: postsCollection,
  spec: specCollection,
}
