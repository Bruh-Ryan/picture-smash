import PostHeader from "./post-header"
import PostImage from "./post-image"
import { CommentList } from "../comment/comment-list"
import CommentForm from "../comment/comment-form"
import type { Post } from "@/types"

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
      <PostHeader author={post.author} title={post.title} />
      <PostImage image={post.image} />
      <div className="p-4">
        <CommentList comments={post.comments} />
        <CommentForm postId={post.id} />
      </div>
    </article>
  )
}
