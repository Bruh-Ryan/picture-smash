import type { Comment } from "./types"
import { CommentCard } from "./comment-card"

export type CommentListProps = {
  comments: Comment[]
}

export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="text-sm text-muted">No comments yet.</p>
  }

  return (
    <div className="divide-y divide-border">
      {comments.map((comment) => (
        <CommentCard key={comment.id} comment={comment} />
      ))}
    </div>
  )
}
