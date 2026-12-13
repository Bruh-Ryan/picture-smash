import { isSupabaseConfigured } from "@/lib/env"
import { safeNext } from "@/lib/redirects"
import SetupNotice from "@/components/setup-notice"
import LoginForm from "./login-form"

export const instant = false

export default async function LoginPage({
  searchParams,
}: PageProps<"/login">) {
  if (!isSupabaseConfigured) {
    return <SetupNotice />
  }

  const params = await searchParams

  return (
    <div className="flex justify-center py-6">
      <LoginForm
        next={safeNext(params.next)}
        notice={
          params.error === "confirmation"
            ? "That confirmation link is invalid or expired. Try logging in or signing up again."
            : undefined
        }
      />
    </div>
  )
}
