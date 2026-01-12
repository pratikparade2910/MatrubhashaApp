"use client"

import { AuthForm } from "@/components/auth/auth-form"
import { loginSchema, type LoginInput } from "@/lib/validations/auth"
import { useAuth } from "@/lib/context/auth-context"
import Link from "next/link"
// import { ThemeToggle } from "@/components/theme-toggle"
import { GraduationCap } from "lucide-react"

export default function LoginPage() {
  const { login } = useAuth()

  const handleLogin = async (data: LoginInput) => {
    await login(data.email, data.password)
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/abstract-colorful-gradient-with-geometric-shapes-e.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/90 to-accent/10" />

      <div className="relative z-10 w-full max-w-md px-4 py-8">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-3 text-3xl font-bold">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
              <GraduationCap className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Matrubhasha
            </span>
          </Link>
        </div>

        <AuthForm
          title="Welcome back"
          description="Sign in to your account to continue"
          schema={loginSchema}
          onSubmit={handleLogin}
          fields={[
            {
              name: "email",
              label: "Email",
              type: "email",
              placeholder: "you@example.com",
            },
            {
              name: "password",
              label: "Password",
              type: "password",
              placeholder: "••••••••",
            },
          ]}
          submitText="Sign in"
          footerText="Don't have an account?"
          footerLink={{ text: "Sign up", href: "/auth/register" }}
        />

        <Link
          href="/auth/forgot"
          className="mt-4 block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          Forgot password? click here !
        </Link>
      </div>
    </div>
  )
}
