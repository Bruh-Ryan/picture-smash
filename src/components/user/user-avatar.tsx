import Image from "next/image"
import type { UserSummary } from "@/types"

const sizeClasses = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-20 w-20 text-2xl",
} as const

const sizePixels = {
  sm: 24,
  md: 32,
  lg: 80,
} as const

type UserAvatarProps = {
  user: UserSummary
  size?: keyof typeof sizeClasses
}

export default function UserAvatar({ user, size = "md" }: UserAvatarProps) {
  const initial = (user.name || user.username).charAt(0).toUpperCase()

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-200 font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300 ${sizeClasses[size]}`}
    >
      {user.avatar ? (
        <Image
          src={user.avatar.src}
          alt=""
          fill
          sizes={`${sizePixels[size]}px`}
          className="object-cover"
        />
      ) : (
        initial
      )}
    </div>
  )
}
