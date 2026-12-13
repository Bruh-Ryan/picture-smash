import "server-only"
import { isSupabaseConfigured } from "@/lib/env"
import { createClient } from "@/lib/supabase/server"
import type { Post } from "@/types"
import { POST_SELECT, toPost, type PostRow } from "./mappers"

export async function getFeed(): Promise<Post[]> {
  if (!isSupabaseConfigured) return []

  const supabase = await createClient()
  const { data, error } = await supabase
    .from("posts")
    .select(POST_SELECT)
    .order("created_at", { ascending: false })
    .order("created_at", { referencedTable: "comments", ascending: true })

  if (error) {
    console.error("Failed to load feed:", error.message)
    return []
  }

  return (data as unknown as PostRow[]).map(toPost)
}

export async function getPostsByAuthorId(authorId: string): Promise<Post[]> {
  if (!isSupabaseConfigured) return []

  const supabase = await createClient()
  const { data, error } = await supabase
    .from("posts")
    .select(POST_SELECT)
    .eq("author_id", authorId)
    .order("created_at", { ascending: false })
    .order("created_at", { referencedTable: "comments", ascending: true })

  if (error) {
    console.error("Failed to load profile posts:", error.message)
    return []
  }

  return (data as unknown as PostRow[]).map(toPost)
}
