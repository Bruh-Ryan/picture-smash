import { beforeEach, describe, expect, it, vi } from "vitest"
import type { UserSummary } from "@/types"

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  insert: vi.fn(),
  revalidatePath: vi.fn(),
  redirect: vi.fn(),
}))

vi.mock("@/lib/auth", () => ({
  getCurrentUser: mocks.getCurrentUser,
}))

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}))

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}))

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(async () => ({
    from: () => ({ insert: mocks.insert }),
  })),
}))

import { addComment, createPost } from "./posts"

const user: UserSummary = {
  id: "real-user",
  username: "ryan",
  name: "Ryan",
  avatar: null,
}

function formData(entries: Record<string, string | File>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(entries)) {
    data.set(key, value)
  }
  return data
}

beforeEach(() => {
  mocks.getCurrentUser.mockReset()
  mocks.insert.mockReset()
  mocks.insert.mockResolvedValue({ error: null })
  mocks.revalidatePath.mockReset()
  mocks.redirect.mockReset()
})

describe("createPost", () => {
  it("rejects logged-out users", async () => {
    mocks.getCurrentUser.mockResolvedValue(null)

    await expect(createPost(undefined, formData({ title: "Hi" }))).resolves.toEqual(
      { error: "Log in to share a picture." },
    )
    expect(mocks.insert).not.toHaveBeenCalled()
  })

  it("requires a title and a photo", async () => {
    mocks.getCurrentUser.mockResolvedValue(user)

    const noTitle = await createPost(undefined, formData({}))
    expect(noTitle?.fieldErrors?.title?.[0]).toContain("Add a title")

    const noPhoto = await createPost(
      undefined,
      formData({ title: "A picture" }),
    )
    expect(noPhoto?.fieldErrors?.photo?.[0]).toContain("Choose a photo")
    expect(mocks.insert).not.toHaveBeenCalled()
  })
})

describe("addComment", () => {
  it("rejects logged-out users", async () => {
    mocks.getCurrentUser.mockResolvedValue(null)

    await expect(
      addComment(undefined, formData({ postId: "p1", body: "hi" })),
    ).resolves.toEqual({ error: "Log in to comment." })
    expect(mocks.insert).not.toHaveBeenCalled()
  })

  it("requires a body", async () => {
    mocks.getCurrentUser.mockResolvedValue(user)

    const state = await addComment(
      undefined,
      formData({ postId: "p1", body: "   " }),
    )
    expect(state?.fieldErrors?.body?.[0]).toContain("Write a comment")
    expect(mocks.insert).not.toHaveBeenCalled()
  })

  it("derives author_id from the session, not the form", async () => {
    mocks.getCurrentUser.mockResolvedValue(user)

    const state = await addComment(
      undefined,
      formData({
        postId: "p1",
        body: "nice",
        author_id: "attacker-supplied-id",
      }),
    )

    expect(state).toEqual({ ok: true })
    expect(mocks.insert).toHaveBeenCalledWith({
      post_id: "p1",
      author_id: "real-user",
      body: "nice",
    })
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/")
  })
})
