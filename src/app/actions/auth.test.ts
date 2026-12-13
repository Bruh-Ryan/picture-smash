import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
}))

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ host: "localhost:3000" })),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
}))

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(async () => ({
    auth: {
      signInWithPassword: mocks.signInWithPassword,
      signUp: mocks.signUp,
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({ data: null, error: null }),
        }),
      }),
    }),
  })),
}))

import { signIn, signUp } from "./auth"

function formData(entries: Record<string, string>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(entries)) {
    data.set(key, value)
  }
  return data
}

beforeEach(() => {
  mocks.signInWithPassword.mockReset()
  mocks.signUp.mockReset()
})

describe("signUp", () => {
  it("returns field errors for invalid input without calling Supabase", async () => {
    const state = await signUp(
      undefined,
      formData({
        username: "a",
        email: "nope",
        password: "short",
      }),
    )

    expect(state?.fieldErrors?.username).toBeTruthy()
    expect(state?.fieldErrors?.email).toBeTruthy()
    expect(state?.fieldErrors?.password).toBeTruthy()
    expect(mocks.signUp).not.toHaveBeenCalled()
  })
})

describe("signIn", () => {
  it("returns field errors for invalid input without calling Supabase", async () => {
    const state = await signIn(
      undefined,
      formData({ email: "nope", password: "" }),
    )

    expect(state?.fieldErrors?.email).toBeTruthy()
    expect(state?.fieldErrors?.password).toBeTruthy()
    expect(mocks.signInWithPassword).not.toHaveBeenCalled()
  })

  it("maps invalid credentials to a friendly message", async () => {
    mocks.signInWithPassword.mockResolvedValue({
      error: { message: "Invalid login credentials" },
    })

    const state = await signIn(
      undefined,
      formData({ email: "ryan@example.com", password: "password123" }),
    )

    expect(state).toEqual({ error: "Invalid email or password." })
  })
})
