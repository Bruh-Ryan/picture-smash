import CommentImage from "./comment-image"
import type { Comment } from "./types"

export type CommentCardProps = {
  comment: Comment
}

export function CommentCard({ comment }: CommentCardProps) {
  return (
    <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
      <span className="font-bold text-zinc-900 dark:text-zinc-50">
        <CommentImage imageUrl={post.image_url} alt={post.title} />
        {comment.img_url}
        {comment.author}
      </span>{" "}
      {comment.body}
    </p>
  )
}
