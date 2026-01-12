"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Award,
  BarChart3,
  Settings,
  GraduationCap,
  Menu,
} from "lucide-react"

const routes = [
  { label: "Overview", icon: LayoutDashboard, href: "/admin" },
  { label: "Users", icon: Users, href: "/admin/users" },
  { label: "Tests", icon: FileText, href: "/admin/tests" },
  { label: "Payments", icon: CreditCard, href: "/admin/payments" },
  { label: "Marks", icon: GraduationCap, href: "/admin/marks" },
  { label: "Top Students", icon: Award, href: "/admin/top10" },
  { label: "Reports", icon: BarChart3, href: "/admin/reports" },
  { label: "Settings", icon: Settings, href: "/admin/self" },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "h-screen border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Toggle */}
      <div className="flex h-16 items-center justify-between px-4">
        {/* {!collapsed && (
          <span className="text-lg font-bold">Admin Panel</span>
        )} */}

        <button
          onClick={() => setCollapsed((v) => !v)}
          className="rounded-md p-2 !hover:bg-amber-300 hover:border-red-500 border-2 "
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <nav className="space-y-1 px-2">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-amber-500 hover:text-amber-800",
              pathname === route.href
                ? "!bg-primary text-primary-foreground"
                : "text-muted-foreground "
            )}
          >
            <route.icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{route.label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
