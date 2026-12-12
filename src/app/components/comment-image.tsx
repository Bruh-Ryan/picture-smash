import Image from "next/image"

type CommentImageProps = {
  imageUrl: string | null
  alt: string
}

export default function CommentImage({ imageUrl, alt }: CommentImageProps) {
  return (
    <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={alt}
          fill
          sizes="24px"
          className="object-cover"
        />
      )}
    </div>
  )
}
