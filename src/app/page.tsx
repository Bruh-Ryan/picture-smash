import { PostCard } from "@/components/post/post-card"
import type { Post, UserSummary } from "@/types"

const sam: UserSummary = {
  username: "sam",
  name: "sam",
  avatar: null,
}

const kim: UserSummary = {
  username: "kim",
  name: "kim",
  avatar: null,
}

const posts: Post[] = [
  {
    id: "1",
    author: {
      username: "rym.xyz.zzy",
      name: "rym.xyz.zzy",
      avatar: null,
    },
    title: "This is not a cat, Change my mind!",
    image: { src: "/placeholder.jpg", alt: "This is not a cat" },
    comments: [
      { id: "c1", author: sam, body: "nice shot!" },
      { id: "c2", author: kim, body: "where is this?" },
    ],
  },
  {
    id: "2",
    author: {
      username: "rym.xyz.zy",
      name: "rym.xyz.zy",
      avatar: null,
    },
    title: "Second post, same layout",
    image: { src: "/placeholder.jpg", alt: "Second post" },
    comments: [
      { id: "c3", author: sam, body: "another one" },
      { id: "c4", author: kim, body: "nice" },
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
