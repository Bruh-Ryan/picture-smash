import Link from "next/link"
import NewPostForm from "@/components/post/new-post-form"
import { PostCard } from "@/components/post/post-card"
import SetupNotice from "@/components/setup-notice"
import { getCurrentUser } from "@/lib/auth"
import { getFeed } from "@/lib/data/posts"
import { isSupabaseConfigured } from "@/lib/env"

export const instant = false

export default async function HomePage() {
  const [posts, user] = await Promise.all([getFeed(), getCurrentUser()])

  return (
    <div className="mx-auto flex max-w-[600px] flex-col gap-6">
      <SetupNotice />

      {user ? (
        <NewPostForm />
      ) : (
        <p className="rounded-2xl border border-border bg-card p-4 text-sm text-muted">
          <Link href="/login" className="font-medium text-foreground underline">
            Log in
          </Link>{" "}
          or{" "}
          <Link href="/signup" className="font-medium text-foreground underline">
            create an account
          </Link>{" "}
          to share pictures and comment.
        </p>
      )}

      {posts.length === 0 ? (
        <p className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted">
          {isSupabaseConfigured
            ? "No posts yet. Be the first to share one."
            : "Connect Supabase to load the feed."}
        </p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </div>
  )
}
