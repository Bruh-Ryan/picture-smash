import { imageFromPath } from "@/lib/images"
import type { Comment, Post, UserSummary } from "@/types"

export type ProfileRow = {
  id: string
  username: string
  name: string
  avatar_url: string | null
}

export type CommentRow = {
  id: string
  body: string
  created_at: string
  author: ProfileRow | null
}

export type PostRow = {
  id: string
  title: string
  image_path: string
  created_at: string
  author: ProfileRow | null
  comments: CommentRow[] | null
}

export const POST_SELECT = `
  id,
  title,
  image_path,
  created_at,
  author:profiles!posts_author_id_fkey (id, username, name, avatar_url),
  comments (
    id,
    body,
    created_at,
    author:profiles!comments_author_id_fkey (id, username, name, avatar_url)
  )
`

export function toUser(profile: ProfileRow | null): UserSummary {
  const name = profile?.name || profile?.username || "Unknown"

  return {
    id: profile?.id ?? "",
    username: profile?.username ?? "unknown",
    name,
    avatar: profile?.avatar_url
      ? { src: profile.avatar_url, alt: name }
      : null,
  }
}

export function toComment(row: CommentRow): Comment {
  return {
    id: row.id,
    author: toUser(row.author),
    body: row.body,
    createdAt: row.created_at,
  }
}

export function toPost(row: PostRow): Post {
  return {
    id: row.id,
    author: toUser(row.author),
    title: row.title,
    image: imageFromPath(row.image_path, row.title) ?? {
      src: "/placeholder.jpg",
      alt: row.title,
    },
    createdAt: row.created_at,
    comments: (row.comments ?? []).map(toComment),
  }
}
