import type { User } from "@supabase/supabase-js"
import { describe, expect, it, vi } from "vitest"

vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`)
  }),
}))

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}))

import { fromAuthUser, requireUser } from "./auth"
import type { UserSummary } from "@/types"

function makeAuthUser(metadata: Record<string, unknown>, email = "ryan@example.com") {
  return {
    id: "user-1",
    email,
    user_metadata: metadata,
  } as unknown as User
}

describe("fromAuthUser", () => {
  it("uses metadata for username and name", () => {
    expect(
      fromAuthUser(
        makeAuthUser({ username: "ryan", name: "Ryan", avatar_url: "https://x/a.png" }),
      ),
    ).toEqual({
      id: "user-1",
      username: "ryan",
      name: "Ryan",
      avatar: { src: "https://x/a.png", alt: "Ryan" },
    })
  })

  it("falls back to the email local part", () => {
    expect(fromAuthUser(makeAuthUser({}))).toMatchObject({
      username: "ryan",
      name: "ryan",
    })
  })

  it("uses the username when no name is provided", () => {
    expect(
      fromAuthUser(makeAuthUser({ username: "handle" })).name,
    ).toBe("handle")
  })
})

describe("requireUser", () => {
  const user: UserSummary = {
    id: "user-1",
    username: "ryan",
    name: "Ryan",
    avatar: null,
  }

  it("redirects to login when there is no user", async () => {
    await expect(requireUser("/profile", async () => null)).rejects.toThrow(
      "REDIRECT:/login?next=%2Fprofile",
    )
  })

  it("returns the user when one exists", async () => {
    await expect(requireUser("/profile", async () => user)).resolves.toEqual(
      user,
    )
  })
})
