"use client"

import Link from "next/link"
import { useActionState } from "react"
import { signIn } from "@/app/actions/auth"
import type { FormState } from "@/lib/form-state"

type LoginFormProps = {
  next: string
  notice?: string
}

export default function LoginForm({ next, notice }: LoginFormProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    signIn,
    undefined,
  )

  return (
    <form
      action={action}
      className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-border bg-card p-6"
    >
      <div>
        <h1 className="text-lg font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted">Log in to post and comment.</p>
      </div>

      {notice && (
        <p className="rounded-xl border border-border bg-background px-3 py-2 text-xs text-muted">
          {notice}
        </p>
      )}

      <input type="hidden" name="next" value={next} />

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
          autoComplete="current-password"
          required
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm font-normal outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
        />
      </label>
      {state?.fieldErrors?.password && (
        <p className="text-xs text-red-500">{state.fieldErrors.password[0]}</p>
      )}

      {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
      >
        {pending ? "Logging in…" : "Log in"}
      </button>

      <p className="text-center text-sm text-muted">
        New here?{" "}
        <Link href="/signup" className="font-medium text-foreground underline">
          Create an account
        </Link>
      </p>
    </form>
  )
}
