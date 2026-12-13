"use client"

import { useActionState } from "react"
import { createPost } from "@/app/actions/posts"
import type { FormState } from "@/lib/form-state"

export default function NewPostForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(
    createPost,
    undefined,
  )

  return (
    <form
      action={action}
      className="flex w-full flex-col gap-3 rounded-2xl border border-border bg-card p-4"
    >
      <h2 className="text-sm font-semibold">Share a picture</h2>

      <input
        name="title"
        placeholder="Give it a title"
        maxLength={140}
        required
        className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
      />
      {state?.fieldErrors?.title && (
        <p className="text-xs text-red-500">{state.fieldErrors.title[0]}</p>
      )}

      <input
        name="photo"
        type="file"
        accept="image/*"
        required
        className="text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-zinc-900 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white dark:file:bg-zinc-50 dark:file:text-zinc-900"
      />
      {state?.fieldErrors?.photo && (
        <p className="text-xs text-red-500">{state.fieldErrors.photo[0]}</p>
      )}

      {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="self-end rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
      >
        {pending ? "Posting…" : "Post"}
      </button>
    </form>
  )
}
