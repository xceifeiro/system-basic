import type React from "react"
import { Sidebar } from "@/components/sidebar"
import { getCurrentUserFromDB } from "@/lib/auth-db"
import { redirect } from "next/navigation"

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUserFromDB()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar user={user} />
      <main className="flex-1 pt-20 lg:ml-64 lg:pt-0">{children}</main>
    </div>
  )
}
