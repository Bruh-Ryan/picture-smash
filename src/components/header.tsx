import Link from "next/link"
import UserAvatar from "@/components/user/user-avatar"
import type { UserSummary } from "@/types"

type HeaderProps = {
  user: UserSummary | null
}

export default function Header({ user }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-[600px] items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          picture smash
        </Link>

        {user ? (
          <Link
            href="/profile"
            aria-label={`${user.name}'s profile`}
            className="rounded-full transition-opacity hover:opacity-80"
          >
            <UserAvatar user={user} size="md" />
          </Link>
        ) : (
          <Link href="/login" className="text-sm font-medium text-muted">
            Log in
          </Link>
        )}
      </div>
    </header>
  )
}
