"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { isSupabaseConfigured } from "@/lib/env"
import type { FormState } from "@/lib/form-state"
import { createClient } from "@/lib/supabase/server"
import { commentSchema, fieldErrors, postSchema } from "@/lib/validation"

const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif"]

export async function createPost(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isSupabaseConfigured) {
    return { error: "Supabase is not configured yet." }
  }

  const user = await getCurrentUser()
  if (!user) {
    return { error: "Log in to share a picture." }
  }

  const parsed = postSchema.safeParse({
    title: formData.get("title") ?? "",
  })
  if (!parsed.success) {
    return { fieldErrors: fieldErrors(parsed.error) }
  }

  const photo = formData.get("photo")
  if (!(photo instanceof File) || photo.size === 0) {
    return { fieldErrors: { photo: ["Choose a photo to upload."] } }
  }

  if (!photo.type.startsWith("image/")) {
    return { fieldErrors: { photo: ["That file is not an image."] } }
  }

  if (photo.size > MAX_PHOTO_BYTES) {
    return { fieldErrors: { photo: ["Keep photos under 5 MB."] } }
  }

  const rawExtension = photo.name.split(".").pop()?.toLowerCase() ?? "jpg"
  const extension = PHOTO_EXTENSIONS.includes(rawExtension)
    ? rawExtension
    : "jpg"
  const imagePath = `${user.id}/${crypto.randomUUID()}.${extension}`

  const supabase = await createClient()

  const { error: uploadError } = await supabase.storage
    .from("photos")
    .upload(imagePath, photo, {
      contentType: photo.type || "image/jpeg",
      cacheControl: "3600",
      upsert: false,
    })

  if (uploadError) {
    return { error: `Upload failed: ${uploadError.message}` }
  }

  const { error: insertError } = await supabase.from("posts").insert({
    author_id: user.id,
    title: parsed.data.title,
    image_path: imagePath,
  })

  if (insertError) {
    await supabase.storage.from("photos").remove([imagePath])
    return { error: `Could not save the post: ${insertError.message}` }
  }

  revalidatePath("/")
  revalidatePath("/profile")
  redirect("/")
}

export async function addComment(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isSupabaseConfigured) {
    return { error: "Supabase is not configured yet." }
  }

  const user = await getCurrentUser()
  if (!user) {
    return { error: "Log in to comment." }
  }

  const postId = formData.get("postId")
  if (typeof postId !== "string" || !postId) {
    return { error: "Missing post." }
  }

  const parsed = commentSchema.safeParse({
    body: formData.get("body") ?? "",
  })
  if (!parsed.success) {
    return { fieldErrors: fieldErrors(parsed.error) }
  }

  const supabase = await createClient()
  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    author_id: user.id,
    body: parsed.data.body,
  })

  if (error) {
    return { error: `Could not add the comment: ${error.message}` }
  }

  revalidatePath("/")
  revalidatePath("/profile")
  return { ok: true }
}
