"use client"

import type React from "react"

import { AuthProvider } from "@/lib/context/auth-context"
import { Toaster } from "react-hot-toast"
import { RegisterServiceWorker } from "./register-sw"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "var(--background)",
            color: "var(--foreground)",
            border: "1px solid var(--border)",
          },
        }}
      />
      <RegisterServiceWorker />
    </AuthProvider>
  )
}
