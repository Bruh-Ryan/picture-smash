import Image from "next/image"
import UserAvatar from "./user-avatar"
import type { UserSummary } from "@/types"

type UserHeaderProps ={
    author: UserSummary
    title: string
}

export default function UserHeader({ author, title }: UserHeaderProps){
    return (
        <header className="flex items-center gap-3 p-4">
            <UserAvatar user={author} size="md"></UserAvatar>
        </header>
    );
}