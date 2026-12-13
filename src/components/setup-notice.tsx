import Link from "next/link"
import { isSupabaseConfigured } from "@/lib/env"

export default function SetupNotice() {
  if (isSupabaseConfigured) return null

  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed">
      <h2 className="mb-2 text-base font-semibold">Connect Supabase first</h2>
      <p className="text-muted">
        Accounts and the feed are ready, but this app needs a Supabase project.
        Add these values to <code className="font-mono">.env.local</code>, then
        restart the dev server:
      </p>
      <pre className="mt-3 overflow-x-auto rounded-xl bg-zinc-100 p-3 font-mono text-xs dark:bg-zinc-800">
        {`NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...`}
      </pre>
      <p className="mt-3 text-muted">
        You can find both in your Supabase project settings under API keys.
      </p>
      <Link href="/" className="mt-4 inline-block font-medium underline">
        Back to the feed
      </Link>
    </div>
  )
}
