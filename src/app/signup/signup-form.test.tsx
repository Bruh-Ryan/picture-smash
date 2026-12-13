import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/app/actions/auth", () => ({
  signUp: vi.fn(),
}))

import SignupForm from "./signup-form"

describe("SignupForm", () => {
  it("renders the signup fields and login link", () => {
    render(<SignupForm />)

    expect(
      screen.getByRole("heading", { name: "Create your account" }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText(/Username/)).toBeRequired()
    expect(screen.getByLabelText(/Display name/)).not.toBeRequired()
    expect(screen.getByLabelText("Email")).toBeRequired()
    expect(screen.getByLabelText("Password")).toBeRequired()
    expect(screen.getByRole("button", { name: "Sign up" })).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "Log in" }),
    ).toHaveAttribute("href", "/login")
  })
})
