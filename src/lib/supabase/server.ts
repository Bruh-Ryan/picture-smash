import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { getSupabaseEnv } from "@/lib/env"
import type { Database } from "./database.types"

/**
 * Server-side Supabase client scoped to the current request's cookies.
 * Server Components cannot write cookies, so token refreshes are best-effort
 * here; `src/proxy.ts` does the reliable refresh before rendering.
 */
export async function createClient() {
  const { url, publishableKey } = getSupabaseEnv()
  const cookieStore = await cookies()

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        } catch {
          // Called from a Server Component; the proxy handles refreshes.
        }
      },
    },
  })
}
