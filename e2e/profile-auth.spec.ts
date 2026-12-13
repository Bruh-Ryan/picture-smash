import { expect, test } from "@playwright/test"

test("logged-out /profile redirects to login", async ({ page }) => {
  await page.goto("/profile")

  await expect(page).toHaveURL(/\/login\?next=%2Fprofile$/)
  await expect(
    page.getByRole("heading", { name: "Welcome back" }),
  ).toBeVisible()
})

test("a forged next parameter cannot become an external redirect", async ({
  page,
}) => {
  await page.goto("/login?next=https://evil.com")

  await expect(page.locator('input[name="next"]')).toHaveValue("/")
})

test("signup is reachable without a session", async ({ page }) => {
  await page.goto("/signup")

  await expect(
    page.getByRole("heading", { name: "Create your account" }),
  ).toBeVisible()
})
