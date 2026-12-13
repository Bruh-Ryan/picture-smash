import { describe, expect, it } from "vitest"
import { toComment, toPost, toUser, type PostRow } from "./mappers"

const profile = {
  id: "user-1",
  username: "ryan",
  name: "Ryan",
  avatar_url: null,
}

describe("toUser", () => {
  it("maps a profile row", () => {
    expect(toUser(profile)).toEqual({
      id: "user-1",
      username: "ryan",
      name: "Ryan",
      avatar: null,
    })
  })

  it("builds an avatar asset when present", () => {
    expect(
      toUser({ ...profile, avatar_url: "https://example.com/a.png" }).avatar,
    ).toEqual({
      src: "https://example.com/a.png",
      alt: "Ryan",
    })
  })

  it("falls back when the profile is missing", () => {
    expect(toUser(null)).toEqual({
      id: "",
      username: "unknown",
      name: "Unknown",
      avatar: null,
    })
  })
})

describe("toComment", () => {
  it("maps a nested comment", () => {
    expect(
      toComment({
        id: "c1",
        body: "nice shot",
        created_at: "2026-12-12T10:00:00Z",
        author: profile,
      }),
    ).toEqual({
      id: "c1",
      body: "nice shot",
      createdAt: "2026-12-12T10:00:00Z",
      author: {
        id: "user-1",
        username: "ryan",
        name: "Ryan",
        avatar: null,
      },
    })
  })
})

describe("toPost", () => {
  const row: PostRow = {
    id: "p1",
    title: "A picture",
    image_path: "user-1/photo.jpg",
    created_at: "2026-12-12T09:00:00Z",
    author: profile,
    comments: [
      {
        id: "c1",
        body: "first",
        created_at: "2026-12-12T09:01:00Z",
        author: profile,
      },
    ],
  }

  it("maps the post, author, image URL, and comments", () => {
    const post = toPost(row)

    expect(post.id).toBe("p1")
    expect(post.author.username).toBe("ryan")
    expect(post.image.src).toBe(
      "https://test.supabase.co/storage/v1/object/public/photos/user-1/photo.jpg",
    )
    expect(post.comments).toHaveLength(1)
    expect(post.comments[0].body).toBe("first")
  })

  it("handles a missing comments array", () => {
    expect(toPost({ ...row, comments: null }).comments).toEqual([])
  })

  it("falls back to the placeholder image", () => {
    expect(toPost({ ...row, image_path: "" }).image.src).toBe(
      "/placeholder.jpg",
    )
  })
})
