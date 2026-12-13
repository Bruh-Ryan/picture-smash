import { describe, expect, it } from "vitest"
import { safeNext } from "./redirects"

describe("safeNext", () => {
  it("allows same-origin absolute paths", () => {
    expect(safeNext("/profile")).toBe("/profile")
    expect(safeNext("/posts/123?tab=comments")).toBe(
      "/posts/123?tab=comments",
    )
  })

  it("blocks protocol-relative URLs", () => {
    expect(safeNext("//evil.com")).toBe("/")
    expect(safeNext("//evil.com/profile", "/profile")).toBe("/profile")
  })

  it("blocks absolute URLs", () => {
    expect(safeNext("https://evil.com")).toBe("/")
    expect(safeNext("http://evil.com", "/profile")).toBe("/profile")
    expect(safeNext("javascript:alert(1)")).toBe("/")
  })

  it("falls back for missing or non-string values", () => {
    expect(safeNext(null)).toBe("/")
    expect(safeNext(undefined, "/profile")).toBe("/profile")
    expect(safeNext("")).toBe("/")
  })
})
