import "server-only"
import { redirect } from "next/navigation"
import type { User } from "@supabase/supabase-js"
import { getSupabaseEnv, isSupabaseConfigured } from "@/lib/env"
import { createClient } from "@/lib/supabase/server"
import type { UserSummary } from "@/types"

type ProfileMetadata = {
  username?: string
  name?: string
  avatar_url?: string
}

function fallbackUsername(user: User) {
  const metadata = user.user_metadata as ProfileMetadata
  return metadata.username?.trim() || user.email?.split("@")[0] || "user"
}

export function fromAuthUser(user: User): UserSummary {
  const metadata = user.user_metadata as ProfileMetadata
  const username = fallbackUsername(user)
  const name = metadata.name?.trim() || username

  return {
    id: user.id,
    username,
    name,
    avatar: metadata.avatar_url
      ? { src: metadata.avatar_url, alt: name }
      : null,
  }
}

/**
 * Single source of truth for "who is signed in?". The rest of the app never
 * reads cookies or the profiles table directly.
 */
export async function getCurrentUser(): Promise<UserSummary | null> {
  if (!isSupabaseConfigured) return null

  // Fail loudly in development if the env is half-configured.
  getSupabaseEnv()

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, name, avatar_url")
    .eq("id", user.id)
    .maybeSingle()

  if (!profile) return fromAuthUser(user)

  return {
    id: profile.id,
    username: profile.username,
    name: profile.name,
    avatar: profile.avatar_url
      ? { src: profile.avatar_url, alt: profile.name }
      : null,
  }
}

export async function requireUser(
  nextPath = "/profile",
  getUser: () => Promise<UserSummary | null> = getCurrentUser,
) {
  const user = await getUser()

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`)
  }

  return user
}
