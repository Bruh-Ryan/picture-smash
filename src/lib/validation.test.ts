import { describe, expect, it } from "vitest"
import {
  commentSchema,
  fieldErrors,
  postSchema,
  signInSchema,
  signUpSchema,
} from "./validation"

describe("signUpSchema", () => {
  const valid = {
    username: "ryan_1",
    name: "Ryan",
    email: "ryan@example.com",
    password: "password123",
  }

  it("accepts a valid signup", () => {
    expect(signUpSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects short usernames", () => {
    const result = signUpSchema.safeParse({ ...valid, username: "ab" })
    expect(result.success).toBe(false)
  })

  it("rejects usernames with spaces or symbols", () => {
    for (const username of ["bad name", "bad-name", "bad@name"]) {
      expect(signUpSchema.safeParse({ ...valid, username }).success).toBe(false)
    }
  })

  it("accepts dots and underscores in usernames", () => {
    expect(
      signUpSchema.safeParse({ ...valid, username: "a.b_c.1" }).success,
    ).toBe(true)
  })

  it("rejects invalid emails", () => {
    expect(
      signUpSchema.safeParse({ ...valid, email: "not-an-email" }).success,
    ).toBe(false)
  })

  it("rejects passwords under 8 characters", () => {
    expect(
      signUpSchema.safeParse({ ...valid, password: "short" }).success,
    ).toBe(false)
  })
})

describe("signInSchema", () => {
  it("requires an email and password", () => {
    expect(
      signInSchema.safeParse({ email: "", password: "" }).success,
    ).toBe(false)
  })

  it("accepts valid credentials", () => {
    expect(
      signInSchema.safeParse({
        email: "ryan@example.com",
        password: "x",
      }).success,
    ).toBe(true)
  })
})

describe("content schemas", () => {
  it("requires a title but allows 140 characters", () => {
    expect(postSchema.safeParse({ title: "" }).success).toBe(false)
    expect(postSchema.safeParse({ title: "a".repeat(140) }).success).toBe(true)
    expect(postSchema.safeParse({ title: "a".repeat(141) }).success).toBe(false)
  })

  it("requires a non-empty comment up to 1000 characters", () => {
    expect(commentSchema.safeParse({ body: "  " }).success).toBe(false)
    expect(commentSchema.safeParse({ body: "nice" }).success).toBe(true)
    expect(
      commentSchema.safeParse({ body: "a".repeat(1001) }).success,
    ).toBe(false)
  })
})

describe("fieldErrors", () => {
  it("groups issues by field", () => {
    const result = signUpSchema.safeParse({
      username: "a",
      email: "nope",
      password: "short",
    })

    expect(result.success).toBe(false)
    if (result.success) return

    const errors = fieldErrors(result.error)
    expect(errors.username?.[0]).toContain("at least 3")
    expect(errors.email?.[0]).toContain("valid email")
    expect(errors.password?.[0]).toContain("at least 8")
  })
})
