/**
 * Only allow redirects to same-origin, absolute paths. Blocks protocol-relative
 * URLs like `//evil.com` and absolute URLs like `https://evil.com`.
 */
export function safeNext(value: unknown, fallback = "/") {
  const next = typeof value === "string" ? value : ""
  return next.startsWith("/") && !next.startsWith("//") ? next : fallback
}
