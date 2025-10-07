"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Home, Users, Shield, LogOut, LayoutDashboard, UserCircle, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface SidebarProps {
  user: {
    userId: string
    email: string
    role: "user" | "gestor" | "admin"
  }
}

export function Sidebar({ user }: SidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  async function handleLogout() {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" })
      if (res.ok) {
        router.push("/login")
      } else {
        console.error("Erro ao deslogar:", await res.text())
      }
    } catch (error) {
      console.error("Erro na requisição de logout:", error)
    }
  }

  const navItems = [
    { title: "Painel", href: "/dashboard", icon: Home, roles: ["user", "gestor", "admin"] },
    { title: "Meu Perfil", href: "/perfil", icon: UserCircle, roles: ["user", "gestor", "admin"] },
    { title: "Gestor", href: "/gestor", icon: Users, roles: ["gestor", "admin"] },
    { title: "Administrador", href: "/admin", icon: Shield, roles: ["admin"] },
  ]

  const filteredNavItems = navItems.filter((item) => item.roles.includes(user.role))

  const roleStyles: Record<string, string> = {
    admin: "bg-green-900/20 text-green-400 border border-green-500/20",
    gestor: "bg-blue-900/20 text-blue-400 border border-blue-500/20",
    user: "bg-slate-800/30 text-slate-300 border border-slate-600/20",
  }

  const roleLabels: Record<string, string> = {
    admin: "Administrador",
    gestor: "Gestor",
    user: "Usuário",
  }

  return (
    <>
      {!isMobileMenuOpen && (
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="fixed left-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900 text-white shadow-lg lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-800 bg-gradient-to-b from-[#0A0E1A] to-[#111827] text-slate-200 shadow-2xl transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-800 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900/40">
              <LayoutDashboard className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Sistema Auth</h2>
              <p className="text-xs text-slate-400">Acesso seguro</p>
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="border-b border-slate-800 p-4">
          <p className="truncate text-sm font-medium text-slate-100">{user.email}</p>
          <div
            className={cn(
              "mt-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
              roleStyles[user.role],
            )}
          >
            {roleLabels[user.role] || user.role}
          </div>
        </div>

        {/* Navegação */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100",
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 transition-colors duration-200",
                    isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-200",
                  )}
                />
                {item.title}
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-slate-800 p-4">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start gap-2 rounded-md text-slate-400 hover:bg-red-900/30 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </aside>
    </>
  )
}
