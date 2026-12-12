import { PostCard } from "./components/post-card"
import type { Post } from "./components/types"

const posts: Post[] = [
  {
    id: "1",
    name: "rym.xyz.zzy",
    title: "This is not a cat, Change my mind!",
    imageUrl: "/placeholder.jpg",
    avatarUrl: null,
    comments: [
      { id: "c1", author: "sam", body: "nice shot!", avatarUrl: null },
      { id: "c2", author: "kim", body: "where is this?", avatarUrl: null },
    ],
  },
  {
    id: "2",
    name: "rym.xyz.yy",
    title: "Second post, same layout",
    imageUrl: "/placeholder-2.jpg",
    avatarUrl: null,
    comments: [
      { id: "c3", author: "sam", body: "another one", avatarUrl: null },
      { id: "c4", author: "lee", body: "nice", avatarUrl: null },
    ],
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}