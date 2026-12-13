"use client"

import { useActionState, useEffect, useRef } from "react"
import { addComment } from "@/app/actions/posts"
import type { FormState } from "@/lib/form-state"

export default function CommentForm({ postId }: { postId: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, action, pending] = useActionState<FormState, FormData>(
    addComment,
    undefined,
  )

  useEffect(() => {
    if (state?.ok) formRef.current?.reset()
  }, [state])

  return (
    <form ref={formRef} action={action} className="flex gap-2 pt-2">
      <input type="hidden" name="postId" value={postId} />
      <input
        name="body"
        placeholder="Add a comment…"
        maxLength={1000}
        className="min-w-0 flex-1 rounded-full border border-border bg-background px-3 py-1.5 text-sm outline-none focus:border-zinc-400 dark:focus:border-zinc-500"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
      >
        {pending ? "…" : "Post"}
      </button>
      {state?.error && (
        <p className="w-full text-xs text-red-500">{state.error}</p>
      )}
      {state?.fieldErrors?.body && (
        <p className="w-full text-xs text-red-500">
          {state.fieldErrors.body[0]}
        </p>
      )}
    </form>
  )
}
