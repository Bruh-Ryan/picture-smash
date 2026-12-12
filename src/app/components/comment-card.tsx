import CommentImage from "./comment-image"
import type { Comment } from "./types"

export type CommentCardProps = {
  comment: Comment
}

export function CommentCard({ comment }: CommentCardProps) {
  return (
    <div className="flex gap-3 py-3">
      <CommentImage imageUrl={comment.avatarUrl} alt="" />
      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <span className="font-bold text-zinc-900 dark:text-zinc-50">
          {comment.author}
        </span>{" "}
        {comment.body}
      </p>
    </div>
  )
}
