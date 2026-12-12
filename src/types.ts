export type ImageAsset = {
  src: string
  alt: string
}

export type UserSummary = {
  username: string
  name: string
  avatar: ImageAsset | null
}

export type Comment = {
  id: string
  author: UserSummary
  body: string
}

export type Post = {
  id: string
  author: UserSummary
  title: string
  image: ImageAsset
  comments: Comment[]
}
