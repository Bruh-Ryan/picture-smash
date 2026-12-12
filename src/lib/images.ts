import type { ImageAsset } from "@/types"

const BUCKET_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/photos`
  : ""

/**
 * Turns a Supabase storage path (or an absolute URL / local public path)
 * into a renderable ImageAsset. Components never build image URLs themselves.
 */
export function imageFromPath(
  path: string | null,
  alt: string,
): ImageAsset | null {
  if (!path) return null

  if (path.startsWith("http") || path.startsWith("/")) {
    return { src: path, alt }
  }

  return { src: BUCKET_URL ? `${BUCKET_URL}/${path}` : path, alt }
}
