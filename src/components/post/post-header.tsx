import UserAvatar from "@/components/user/user-avatar"
import type { UserSummary } from "@/types"

type PostHeaderProps = {
  author: UserSummary
  title: string
}

export default function PostHeader({ author, title }: PostHeaderProps) {
  return (
    <header className="flex items-center gap-3 p-4">
      <UserAvatar user={author} size="md" />
      <div className="min-w-0">
        <p className="text-xs text-muted">{author.name}</p>
        <h2 className="truncate text-sm font-semibold">{title}</h2>
      </div>
    </header>
  )
}
