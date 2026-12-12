import UserAvatar from "@/components/user/user-avatar"
import type { Comment } from "@/types"

export type CommentCardProps = {
  comment: Comment
}

export function CommentCard({ comment }: CommentCardProps) {
  return (
    <div className="flex gap-3 py-3">
      <UserAvatar user={comment.author} size="sm" />
      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <span className="font-bold text-zinc-900 dark:text-zinc-50">
          {comment.author.name}
        </span>{" "}
        {comment.body}
      </p>
    </div>
  )
}
