import { describe, expect, it } from "vitest"
import { friendlyAuthError } from "./auth-errors"

describe("friendlyAuthError", () => {
  it("maps duplicate emails", () => {
    expect(friendlyAuthError("User already registered")).toContain(
      "already exists",
    )
  })

  it("maps invalid credentials", () => {
    expect(friendlyAuthError("Invalid login credentials")).toBe(
      "Invalid email or password.",
    )
  })

  it("maps unconfirmed emails", () => {
    expect(friendlyAuthError("Email not confirmed")).toBe(
      "Confirm your email before logging in.",
    )
  })

  it("maps duplicate usernames", () => {
    expect(
      friendlyAuthError('duplicate key value violates unique constraint "profiles_username_key"'),
    ).toContain("username is already taken")
  })

  it("passes unknown messages through", () => {
    expect(friendlyAuthError("Something odd happened")).toBe(
      "Something odd happened",
    )
  })
})
