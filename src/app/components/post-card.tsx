import Title from "./title"
import PostImage from "./image"
import { CommentList } from "./comment-list"
import type { Post } from "./types"

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
      <Title name={post.name} title={post.title} avatarUrl={post.avatarUrl} />
      <PostImage imageUrl={post.imageUrl} alt={post.title} />
      <div className="p-4">
        <CommentList comments={post.comments} />
      </div>
    </article>
  )
}
