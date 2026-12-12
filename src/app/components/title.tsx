import Image from "next/image"

type TitleProps = {
  name: string
  title: string
  avatarUrl: string | null
}

export default function Title({ name, title, avatarUrl }: TitleProps) {
  return (
    <header className="flex items-center gap-3 p-4">
      <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
        {avatarUrl && (
          <Image
            src={avatarUrl}
            alt=""
            fill
            sizes="32px"
            className="object-cover"
          />
        )}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted">{name}</p>
        <h2 className="truncate text-sm font-semibold">{title}</h2>
      </div>
    </header>
  )
}
