"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import Link from "next/link"

interface AuthFormProps<T> {
  title: string
  description: string
  schema: any
  onSubmit: (data: T) => Promise<void>
  fields: {
    name: string
    label: string
    type: string
    placeholder?: string
    options?: { value: string; label: string }[]
  }[]
  submitText: string
  footerText?: string
  footerLink?: { text: string; href: string }
}

export function AuthForm<T extends Record<string, any>>({
  title,
  description,
  schema,
  onSubmit,
  fields,
  submitText,
  footerText,
  footerLink,
}: AuthFormProps<T>) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<T>({
    resolver: zodResolver(schema),
  })

  const onFormSubmit = async (data: T) => {
    try {
      setError("")
      setLoading(true)
      await onSubmit(data)
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-semibold tracking-tight">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {fields.map((field) => (
            <div key={field.name} className="space-y-2">
              <Label htmlFor={field.name}>{field.label}</Label>
              {field.type === "select" ? (
                <select
                  id={field.name}
                  {...register(field.name as any)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select...</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  {...register(field.name as any)}
                />
              )}
              {errors[field.name] && (
                <p className="text-sm text-destructive">{errors[field.name]?.message as string}</p>
              )}
            </div>
          ))}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Loading..." : submitText}
          </Button>

          {footerText && footerLink && (
            <p className="text-center text-sm text-muted-foreground">
              {footerText}{" "}
              <Link href={footerLink.href} className="font-medium text-primary hover:underline">
                {footerLink.text}
              </Link>
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
