export function friendlyAuthError(message: string) {
  const lower = message.toLowerCase()

  if (lower.includes("already registered") || lower.includes("already exists")) {
    return "An account with that email already exists. Try logging in."
  }
  if (lower.includes("invalid login credentials")) {
    return "Invalid email or password."
  }
  if (lower.includes("email not confirmed")) {
    return "Confirm your email before logging in."
  }
  if (lower.includes("duplicate") || lower.includes("profiles_username_key")) {
    return "That username is already taken. Pick another one."
  }

  return message
}
