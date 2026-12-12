import { PostCard, type Post } from "./components/post-card"

const sample: Post = {
  id: "1",
  name:"rym.xyz.zzy",
  title: "This is not a cat, Change my mind! you say it is a cat but it is not a cat",
  imageUrl: "/placeholder.jpg",
  avatarUrl: null,
  comments: [
    { id: "c1", img_url: "", author: "sam", body: "nice shot!" },
    { id: "c2", img_url: "", author: "kim", body: "where is this?" },
  ],
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center gap-6 p-4">
      <PostCard post= {sample} />
    </div>
  )
}
