"use client"

import { useState } from "react"
import { AuthForm } from "@/components/auth/auth-form"
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth"
import { authApi } from "@/lib/api"
import Link from "next/link"
// import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function ForgotPasswordPage() {
  const [success, setSuccess] = useState(false)

  const handleForgotPassword = async (data: ForgotPasswordInput) => {
    const response = await authApi.forgotPassword(data)
    if (response.success) {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        {/* <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div> */}
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-6 w-6 text-success" />
            </div>
            <CardTitle>Check your email</CardTitle>
            <CardDescription>We've sent you a password reset link</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/auth/login" className="block text-center text-sm text-primary hover:underline">
              Back to sign in
            </Link>
          </CardContent>
        </Card>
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
        title="Reset password"
        description="Enter your email to receive a password reset link"
        schema={forgotPasswordSchema}
        onSubmit={handleForgotPassword}
        fields={[
          {
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "you@example.com",
          },
        ]}
        submitText="Send reset link"
        footerText="Remember your password?"
        footerLink={{ text: "Sign in", href: "/auth/login" }}
      />
    </div>
  )
}
