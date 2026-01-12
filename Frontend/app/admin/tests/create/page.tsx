"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { testSchema, type TestInput } from "@/lib/validations/test"
import { testsApi } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import toast from "react-hot-toast"

export default function CreateTestPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TestInput>({
    resolver: zodResolver(testSchema),
    defaultValues: {
      isActive: true,
      link: "",
    },
  })

  const onSubmit = async (data: TestInput) => {
    try {
      setError("")
      setLoading(true)
      const response = await testsApi.create(data)
      if (response.success) {
        toast.success("Test created successfully!")
        router.push("/admin/tests")
      }
    } catch (err: any) {
      setError(err.message || "Failed to create test")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Create Test</h1>
        <p className="text-muted-foreground">Add a new academic test</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Test Details</CardTitle>
          <CardDescription>Fill in the information for the new test</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...register("title")} placeholder="Advanced Mathematics Test" />
              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register("description")} placeholder="Test description..." rows={4} />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="fee">Application Fee</Label>
              <Input
                id="fee"
                type="number"
                step="0.01"
                {...register("fee", { valueAsNumber: true })}
                placeholder="50.00"
              />
              {errors.fee && <p className="text-sm text-destructive">{errors.fee.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate">Date</Label>
              <Input id="startDate" type="date" {...register("startDate")} />
              {errors.startDate && <p className="text-sm text-destructive">{errors.startDate.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">External Link (optional)</Label>
              <Input id="link" type="url" {...register("link")} placeholder="https://example.com/details" />
              {errors.link && <p className="text-sm text-destructive">{errors.link.message}</p>}
            </div>

            <div className="flex items-center gap-2">
              <input id="isActive" type="checkbox" {...register("isActive")} className="h-4 w-4 rounded border-input" />
              <Label htmlFor="isActive" className="font-normal">
                Activev (visible to students)
              </Label>
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Test"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
