import Image from "next/image"
import type { ImageAsset } from "@/types"

type PostImageProps = {
  image: ImageAsset
}

export default function PostImage({ image }: PostImageProps) {
  return (
    <div className="relative aspect-square w-full bg-zinc-100 dark:bg-zinc-800">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 100vw, 600px"
        className="object-cover"
      />
    </div>
  )
}
