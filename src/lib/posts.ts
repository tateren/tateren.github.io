import { getCollection, type CollectionEntry } from "astro:content"
import { excerpt } from "./excerpt"

export type Post = CollectionEntry<"blog">

/** 記事を日付の新しい順に返す */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog")
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export function postUrl(post: Post): string {
  return `/${post.id}/`
}

/** Gatsby 版と同じ YYYY-MM-DD（UTC） */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function postExcerpt(post: Post, pruneLength = 140): string {
  return excerpt(post.body ?? "", pruneLength)
}
