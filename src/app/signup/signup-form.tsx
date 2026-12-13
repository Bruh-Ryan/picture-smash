"use client"

import Link from "next/link"
import { useActionState } from "react"
import { signUp } from "@/app/actions/auth"
import type { FormState } from "@/lib/form-state"

export default function SignupForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(
    signUp,
    undefined,
  )

  return (
    <form
      action={action}
      className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-border bg-card p-6"
    >
      <div>
        <h1 className="text-lg font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="text-sm text-muted">
          Pick a username and start smashing pictures.
        </p>
      </div>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Username
        <input
          name="username"
          autoComplete="username"
          required
          minLength={3}
          maxLength={24}
          pattern="[a-zA-Z0-9._]+"
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm font-normal outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
        />
      </label>
      {state?.fieldErrors?.username && (
        <p className="text-xs text-red-500">{state.fieldErrors.username[0]}</p>
      )}

      <label className="flex flex-col gap-1 text-sm font-medium">
        Display name <span className="font-normal text-muted">(optional)</span>
        <input
          name="name"
          autoComplete="name"
          maxLength={50}
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm font-normal outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm font-normal outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
        />
      </label>
      {state?.fieldErrors?.email && (
        <p className="text-xs text-red-500">{state.fieldErrors.email[0]}</p>
      )}

      <label className="flex flex-col gap-1 text-sm font-medium">
        Password
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm font-normal outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
        />
      </label>
      {state?.fieldErrors?.password && (
        <p className="text-xs text-red-500">{state.fieldErrors.password[0]}</p>
      )}

      {state?.error && <p className="text-sm text-red-500">{state.error}</p>}
      {state?.success && (
        <p className="text-sm text-emerald-600 dark:text-emerald-400">
          {state.success}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
      >
        {pending ? "Creating account…" : "Sign up"}
      </button>

      <p className="text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-foreground underline">
          Log in
        </Link>
      </p>
    </form>
  )
}
