"use server"

import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { friendlyAuthError } from "@/lib/auth-errors"
import { isSupabaseConfigured } from "@/lib/env"
import type { FormState } from "@/lib/form-state"
import { safeNext } from "@/lib/redirects"
import { createClient } from "@/lib/supabase/server"
import { fieldErrors, signInSchema, signUpSchema } from "@/lib/validation"

export async function signUp(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isSupabaseConfigured) {
    return { error: "Supabase is not configured yet. Add your project URL and publishable key to .env.local." }
  }

  const parsed = signUpSchema.safeParse({
    username: formData.get("username") ?? "",
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    password: formData.get("password") ?? "",
  })

  if (!parsed.success) {
    return { fieldErrors: fieldErrors(parsed.error) }
  }

  const { username, name, email, password } = parsed.data
  const supabase = await createClient()
  const headerStore = await headers()
  const origin = `${headerStore.get("x-forwarded-proto") ?? "http"}://${
    headerStore.get("host") ?? "localhost:3000"
  }`

  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", username)
    .maybeSingle()

  if (existing) {
    return { fieldErrors: { username: ["That username is already taken."] } }
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username,
        name: name || username,
      },
      emailRedirectTo: `${origin}/auth/callback?next=/profile`,
    },
  })

  if (error) {
    return { error: friendlyAuthError(error.message) }
  }

  if (!data.session) {
    return {
      success: "Check your email to confirm your account, then log in.",
    }
  }

  // Normally the database trigger creates this row. Keep a fallback in case
  // the trigger is ever removed or fails.
  if (data.user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", data.user.id)
      .maybeSingle()

    if (!profile) {
      await supabase.from("profiles").insert({
        id: data.user.id,
        username,
        name: name || username,
      })
    }
  }

  revalidatePath("/", "layout")
  redirect("/profile")
}

export async function signIn(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isSupabaseConfigured) {
    return { error: "Supabase is not configured yet. Add your project URL and publishable key to .env.local." }
  }

  const parsed = signInSchema.safeParse({
    email: formData.get("email") ?? "",
    password: formData.get("password") ?? "",
  })

  if (!parsed.success) {
    return { fieldErrors: fieldErrors(parsed.error) }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)

  if (error) {
    return { error: friendlyAuthError(error.message) }
  }

  revalidatePath("/", "layout")
  redirect(safeNext(formData.get("next")))
}

export async function signOut() {
  if (isSupabaseConfigured) {
    const supabase = await createClient()
    await supabase.auth.signOut()
  }

  revalidatePath("/", "layout")
  redirect("/")
}
