export type Comment = {
  id: string
  author: string
  body: string
  avatarUrl: string | null
}

export type Post = {
  id: string
  name: string
  title: string
  imageUrl: string | null
  avatarUrl: string | null
  comments: Comment[]
}
