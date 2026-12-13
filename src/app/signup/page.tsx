import { isSupabaseConfigured } from "@/lib/env"
import SetupNotice from "@/components/setup-notice"
import SignupForm from "./signup-form"

export default function SignupPage() {
  if (!isSupabaseConfigured) {
    return <SetupNotice />
  }

  return (
    <div className="flex justify-center py-6">
      <SignupForm />
    </div>
  )
}
