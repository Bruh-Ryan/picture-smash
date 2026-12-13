import { z } from "zod"

const username = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters.")
  .max(24, "Username must be at most 24 characters.")
  .regex(
    /^[a-zA-Z0-9._]+$/,
    "Use letters, numbers, dots, or underscores only.",
  )

const email = z.email("Enter a valid email address.").trim()

const password = z
  .string()
  .min(8, "Password must be at least 8 characters.")

export const signUpSchema = z.object({
  username,
  name: z.string().trim().max(50, "Name is too long.").optional(),
  email,
  password,
})

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
})

export const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Add a title.")
    .max(140, "Title must be 140 characters or fewer."),
})

export const commentSchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, "Write a comment.")
    .max(1000, "Comment must be 1000 characters or fewer."),
})

export function fieldErrors(
  error: z.ZodError,
): Record<string, string[]> {
  const errors: Record<string, string[]> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form")
    errors[key] = [...(errors[key] ?? []), issue.message]
  }
  return errors
}
