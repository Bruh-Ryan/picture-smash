import Title from "./title"
import PostImage from "./image"
import { CommentList } from "./comment-list"

export type Comment = {
  id: string
  img_url: string
  author: string
  body: string
}

export type Post = {
  id: string
  name: string
  title: string
  imageUrl: string | null
  avatarUrl: string | null
  comments: Comment[]
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="max-w-md mx-auto bg-zinc-900 rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      <Title name={post.name} title={post.title} />
        <div className="w-full flex flex-col items-center">
            <PostImage imageUrl={post.imageUrl} alt={post.title} />
            <div className="p-4">
                <CommentList comments={post.comments} />
            </div>
        </div>
    </article>
  );
}
