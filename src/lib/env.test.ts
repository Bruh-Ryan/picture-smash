import { describe, expect, it } from "vitest"
import { readSupabaseConfig } from "./env"

describe("readSupabaseConfig", () => {
  it("accepts a valid https URL and publishable key", () => {
    expect(
      readSupabaseConfig({
        url: "https://abc.supabase.co",
        publishableKey: "sb_publishable_abc",
      }),
    ).toEqual({
      url: "https://abc.supabase.co",
      publishableKey: "sb_publishable_abc",
      configured: true,
    })
  })

  it("trims whitespace", () => {
    expect(
      readSupabaseConfig({
        url: "  https://abc.supabase.co  ",
        publishableKey: "  sb_publishable_abc  ",
      }).configured,
    ).toBe(true)
  })

  it("is unconfigured when values are missing", () => {
    expect(readSupabaseConfig({}).configured).toBe(false)
    expect(
      readSupabaseConfig({ url: "https://abc.supabase.co" }).configured,
    ).toBe(false)
  })

  it("rejects placeholder values", () => {
    expect(
      readSupabaseConfig({
        url: "https://placeholder.supabase.co",
        publishableKey: "sb_publishable_abc",
      }).configured,
    ).toBe(false)
    expect(
      readSupabaseConfig({
        url: "https://abc.supabase.co",
        publishableKey: "placeholder",
      }).configured,
    ).toBe(false)
  })

  it("requires https", () => {
    expect(
      readSupabaseConfig({
        url: "http://localhost:54321",
        publishableKey: "sb_publishable_abc",
      }).configured,
    ).toBe(false)
  })
})
