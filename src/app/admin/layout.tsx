"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import {
  LayoutDashboard, Users, Settings, Shield, LogOut, Menu,
  Activity, FileText, CreditCard, MessageSquare, ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface NavItem {
  icon: typeof LayoutDashboard
  label: string
  href: string
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Overview", href: "/admin" },
  { icon: Users, label: "Users", href: "/admin/users" },
  { icon: MessageSquare, label: "Conversations", href: "/admin/conversations" },
  { icon: Activity, label: "Analytics", href: "/admin/analytics" },
  { icon: CreditCard, label: "Plans & Billing", href: "/admin/billing" },
  { icon: FileText, label: "Content", href: "/admin/content" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const { user, loading, isAdmin, signOut } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = useCallback(async () => {
    await signOut()
    router.push("/admin/login")
  }, [signOut, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816]">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: "0s" }} />
          <div className="w-3 h-3 rounded-full bg-secondary/60 animate-bounce" style={{ animationDelay: "0.15s" }} />
          <div className="w-3 h-3 rounded-full bg-highlight/60 animate-bounce" style={{ animationDelay: "0.3s" }} />
        </div>
      </div>
    )
  }

  if (!user) {
    router.push("/admin/login")
    return null
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816]">
        <div className="glass-card p-8 text-center max-w-md">
          <Shield className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Access Denied</h2>
          <p className="text-white/60 mb-6">You do not have admin privileges.</p>
          <Link href="/">
            <Button variant="glass">Back to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050816] flex">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 z-50 h-screen flex-shrink-0 border-r border-white/5 bg-background/95 backdrop-blur-2xl transition-all duration-300 flex flex-col",
          collapsed ? "w-16" : "w-64",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className={cn("flex items-center h-16 border-b border-white/5 px-4", collapsed && "justify-center")}>
          {!collapsed && (
            <Link href="/admin" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-sm">Admin Panel</span>
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "hidden lg:flex w-8 h-8 rounded-lg items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/5 transition-all",
              collapsed && "ml-0"
            )}
          >
            <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  collapsed && "justify-center px-2",
                  isActive
                    ? "bg-secondary/10 text-secondary"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
                {isActive && !collapsed && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-secondary" />}
              </Link>
            )
          })}
        </nav>

        <div className={cn("border-t border-white/5 p-3", collapsed && "flex flex-col items-center")}>
          {!collapsed && (
            <div className="px-3 pb-3">
              <p className="text-xs text-white/30 truncate">{user?.email}</p>
              <p className="text-[10px] text-secondary font-medium uppercase tracking-wider">{user?.role}</p>
            </div>
          )}
          <button
            onClick={handleSignOut}
            className={cn(
              "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-400/70 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200",
              collapsed && "justify-center px-2"
            )}
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-white/5 bg-background/80 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/5"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden lg:flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
              <Shield className="w-3 h-3 text-secondary" />
            </div>
            <span className="text-xs text-white/30">
              Admin / {navItems.find(i => i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href))?.label || "Page"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              View Site
            </Link>
          </div>
        </header>

        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
