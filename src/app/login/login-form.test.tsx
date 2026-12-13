import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/app/actions/auth", () => ({
  signIn: vi.fn(),
}))

import LoginForm from "./login-form"

describe("LoginForm", () => {
  it("renders the login fields and signup link", () => {
    render(<LoginForm next="/profile" />)

    expect(
      screen.getByRole("heading", { name: "Welcome back" }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeRequired()
    expect(screen.getByLabelText("Password")).toBeRequired()
    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/signup")
  })

  it("keeps the intended next path in the form", () => {
    const { container } = render(<LoginForm next="/profile?tab=posts" />)

    expect(
      container.querySelector<HTMLInputElement>('input[name="next"]')?.value,
    ).toBe("/profile?tab=posts")
  })

  it("shows a notice when provided", () => {
    render(<LoginForm next="/" notice="Confirmation link expired." />)

    expect(screen.getByText("Confirmation link expired.")).toBeInTheDocument()
  })
})
