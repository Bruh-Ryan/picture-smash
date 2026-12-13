import { createBrowserClient } from "@supabase/ssr"
import { getSupabaseEnv } from "@/lib/env"
import type { Database } from "./database.types"

/**
 * Browser Supabase client. Not required by the current server-action auth
 * flow, but useful later for client-side realtime or uploads.
 */
export function createClient() {
  const { url, publishableKey } = getSupabaseEnv()
  return createBrowserClient<Database>(url, publishableKey)
}
