export type SupabaseConfigInput = {
  url?: string
  publishableKey?: string
}

export type SupabaseConfig = {
  url: string
  publishableKey: string
  configured: boolean
}

/**
 * Pure config reader so tests can inject env values without touching
 * `process.env` or resetting modules.
 */
export function readSupabaseConfig({
  url,
  publishableKey,
}: SupabaseConfigInput): SupabaseConfig {
  const trimmedUrl = url?.trim() ?? ""
  const trimmedKey = publishableKey?.trim() ?? ""

  const configured = Boolean(
    trimmedUrl &&
      trimmedKey &&
      trimmedUrl.startsWith("https://") &&
      !trimmedUrl.includes("placeholder") &&
      !trimmedKey.includes("placeholder"),
  )

  return {
    url: trimmedUrl,
    publishableKey: trimmedKey,
    configured,
  }
}

const currentConfig = readSupabaseConfig({
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  publishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
})

/**
 * Local development can run without a Supabase project. When the env values
 * are missing or still placeholders, auth pages show a setup notice instead
 * of making failing network requests.
 */
export const isSupabaseConfigured = currentConfig.configured

export function getSupabaseEnv() {
  if (!currentConfig.configured) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.",
    )
  }

  return {
    url: currentConfig.url,
    publishableKey: currentConfig.publishableKey,
  }
}
