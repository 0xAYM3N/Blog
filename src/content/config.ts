import { z, defineCollection, type CollectionEntry } from 'astro:content'

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pubDate: z.string(),
    tags: z.array(z.string()),
    thumbnail: z.string(),
  }),
})

const booksCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    pubDate: z.string(),
    tags: z.array(z.string()).default([]),
    thumbnail: z.string(),
  }),
})

export const collections = {
  posts: postsCollection,
  books: booksCollection,
}

export type Post = CollectionEntry<'posts'>
export type Book = CollectionEntry<'books'>
