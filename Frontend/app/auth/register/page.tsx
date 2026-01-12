"use client"
import { useRouter } from "next/navigation"
import { AuthForm } from "@/components/auth/auth-form"
import { registerSchema, type RegisterInput } from "@/lib/validations/auth"
import { authApi } from "@/lib/api"
import Link from "next/link"
// import { ThemeToggle } from "@/components/theme-toggle"
import toast from "react-hot-toast"
import { GraduationCap } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()

  const handleRegister = async (data: RegisterInput) => {
    const response = await authApi.register(data)
    if (response.success) {
      toast.success("Account created successfully! Please sign in.")
      router.push("/auth/login")
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/abstract-vibrant-educational-background-pattern-t.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-background/90 to-primary/10" />

      <div className="relative z-10 w-full max-w-md px-4 py-8">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-3 text-3xl font-bold">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-accent">
              <GraduationCap className="h-7 w-7 text-secondary-foreground" />
            </div>
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Matrubhasha
            </span>
          </Link>
        </div>

        <AuthForm
          title="Create an account"
          description="Sign up to get started with academic tests"
          schema={registerSchema}
          onSubmit={handleRegister}
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "John Doe",
            },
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
            {
              name: "profession",
              label: "Profession",
              type: "select",
              options: [
                { value: "student", label: "Student" },
                { value: "teacher", label: "Teacher" },
                { value: "professional", label: "Professional" },
                { value: "other", label: "Other" },
              ],
            },
          ]}
          submitText="Create account"
          footerText="Already have an account?"
          footerLink={{ text: "Sign in", href: "/auth/login" }}
        />
      </div>
    </div>
  )
}
