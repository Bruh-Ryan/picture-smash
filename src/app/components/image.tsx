import Image from "next/image"

type PostImageProps = {
  imageUrl: string | null
  alt: string
}

export default function PostImage({ imageUrl, alt }: PostImageProps) {
  return (
    <div className="relative aspect-square w-full bg-zinc-100 dark:bg-zinc-800">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, 600px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-zinc-400">
          No photo
        </div>
      )}
    </div>
  )
}
