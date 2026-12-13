import { signOut } from "@/app/actions/auth"
import { PostCard } from "@/components/post/post-card"
import SetupNotice from "@/components/setup-notice"
import UserAvatar from "@/components/user/user-avatar"
import { requireUser } from "@/lib/auth"
import { getPostsByAuthorId } from "@/lib/data/posts"
import { isSupabaseConfigured } from "@/lib/env"

export const instant = false

export default async function ProfilePage() {
  if (!isSupabaseConfigured) {
    return <SetupNotice />
  }

  const user = await requireUser("/profile")
  const userPosts = await getPostsByAuthorId(user.id)

  return (
    <div className="mx-auto flex w-full max-w-[600px] flex-col gap-6">
      <header className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-6">
        <UserAvatar user={user} size="lg" />
        <div className="flex flex-1 flex-col items-start">
          <h1 className="text-lg font-semibold tracking-tight">{user.name}</h1>
          <p className="text-sm text-muted">@{user.username}</p>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
          >
            Log out
          </button>
        </form>
      </header>

      <h2 className="text-sm font-medium text-muted">
        {userPosts.length} {userPosts.length === 1 ? "post" : "posts"}
      </h2>

      {userPosts.length === 0 ? (
        <p className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted">
          No posts yet.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {userPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
