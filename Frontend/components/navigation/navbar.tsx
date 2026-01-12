"use client"

import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/lib/context/auth-context"
import { Button } from "@/components/ui/button"
// import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  User,
  LogOut,
  LayoutDashboard,
  GraduationCap,
  Menu,
} from "lucide-react"

const userNavLinks = [
  { label: "Tests", href: "/tests" },
  { label: "My Tests", href: "/tests/my" },
  { label: "Payments", href: "/payments/my" },
  { label: "Marks", href: "/marks/upload" },
]

// const adminNavLinks = [
//   { label: "Tests", href: "/admin/tests" },
//   { label: "Payments", href: "/admin/payments" },
//   { label: "Marks", href: "/admin/marks" },
// ]


export function Navbar() {
  const { user, logout, loading } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Debug logging
  if (typeof window !== "undefined") {
    // console.log("Navbar Debug:", { user, loading, role: user?.role })
  }

  const navLinks =
    // user?.role === "admin"
    //   ? adminNavLinks
      user?.role === "user"
      ? userNavLinks
      : []

  const hasNav = navLinks.length > 0
  const isAuthenticated = user !== null && !loading

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-primary/20 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
  {/* Top bar */}
  <div className="container mx-auto flex h-16 items-center justify-between px-4">
    <div className="flex items-center gap-4">
      {isAuthenticated && (
  <button
    className="md:hidden text-foreground"
    onClick={() => setMobileOpen((v) => !v)}
    aria-label="Toggle menu"
  >
    <Menu className="h-6 w-6" />
  </button>
)}



      <Link href="/" className="flex items-center gap-2 text-xl font-bold">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
          <GraduationCap className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
  Matrubhasha  
</span>

      </Link>

      {/* Desktop links */}
      <div className="hidden items-center gap-6 md:flex">
        {isAuthenticated && navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>

    {/* Right */}
    <div className="flex items-center gap-4">
      {isAuthenticated && user && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                <User className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="hidden sm:inline">{user.name}</span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link href="/profile">Profile</Link>
            </DropdownMenuItem>

            {user.role === "admin" && (
              <DropdownMenuItem asChild>
                <Link href="/admin">Admin Dashboard</Link>
              </DropdownMenuItem>
            )}

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={logout}>
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  </div>

  {/*  Mobile menu (OUTSIDE height-constrained bar) */}
  {mobileOpen && isAuthenticated && (
    <div className="md:hidden border-t border-border bg-background">
      <div className="container mx-auto px-4 py-4 space-y-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-primary transition"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  )}
</nav>

  )
}
