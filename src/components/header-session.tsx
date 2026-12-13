import { io } from "next/cache"
import Header from "@/components/header"
import { getCurrentUser } from "@/lib/auth"

export default async function HeaderSession() {
  await io()
  const user = await getCurrentUser()
  return <Header user={user} />
}
