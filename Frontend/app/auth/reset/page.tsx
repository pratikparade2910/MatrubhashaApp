"use client"

import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AuthForm } from "@/components/auth/auth-form"
import { resetPasswordSchema, type ResetPasswordInput } from "@/lib/validations/auth"
import { authApi } from "@/lib/api"
import Link from "next/link"
// import { ThemeToggle } from "@/components/theme-toggle"
import toast from "react-hot-toast"

function ResetPasswordContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  const handleResetPassword = async (data: ResetPasswordInput) => {
    if (!token) {
      throw new Error("Reset token is missing")
    }

    const response = await authApi.resetPassword({
      token,
      password: data.password,
    })

    if (response.success) {
      toast.success("Password reset successfully!")
      router.push("/auth/login")
    }
  }

  if (!token) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Invalid Reset Link</h1>
          <p className="mt-2 text-muted-foreground">The password reset link is invalid or has expired.</p>
          <Link href="/auth/forgot" className="mt-4 inline-block text-primary hover:underline">
            Request a new link
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      {/* <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div> */}
      <div className="mb-8 flex justify-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Matrubhasha
          </span>
        </Link>
      </div>
      <AuthForm
        title="Set new password"
        description="Enter your new password below"
        schema={resetPasswordSchema}
        onSubmit={handleResetPassword}
        fields={[
          {
            name: "password",
            label: "New Password",
            type: "password",
            placeholder: "••••••••",
          },
          {
            name: "confirmPassword",
            label: "Confirm Password",
            type: "password",
            placeholder: "••••••••",
          },
        ]}
        submitText="Reset password"
        footerText="Remember your password?"
        footerLink={{ text: "Sign in", href: "/auth/login" }}
      />
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">Loading...</div>
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  )
}
