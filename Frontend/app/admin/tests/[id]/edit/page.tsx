"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { testsApi } from "@/lib/api"
import type { Test } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import toast from "react-hot-toast"

export default function EditTestPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    title: "",
    description: "",
    fee: "",
    startDate: "",
    link: "",
  })

  useEffect(() => {
    const load = async () => {
      try {
        const res = await testsApi.getById(resolvedParams.id)
        if (res.success && res.data) {
          const test = res.data as Test
          setForm({
            title: test.title ?? "",
            description: test.description ?? "",
            fee: test.fee?.toString() ?? "",
            startDate: test.startDate ? test.startDate.slice(0, 10) : "",
            link: (test as any).link ?? "",
          })
        }
      } catch (err: any) {
        setError(err.message || "Failed to load test")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [resolvedParams.id])

  const onSubmit = async () => {
    try {
      setError("")
      setSaving(true)
      const res = await testsApi.update(resolvedParams.id, {
        title: form.title,
        description: form.description,
        fee: Number(form.fee),
        startDate: form.startDate,
        link: form.link,
      })
      if (res.success) {
        toast.success("Test updated")
        router.push("/admin/tests")
      }
    } catch (err: any) {
      setError(err.message || "Failed to update test")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Edit Test</h1>
        <p className="text-muted-foreground">Update test details</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Test Details</CardTitle>
          <CardDescription>Modify the information for this test</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (
            <div className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Advanced Mathematics Test"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Test description..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fee">Application Fee</Label>
                <Input
                  id="fee"
                  type="number"
                  step="0.01"
                  value={form.fee}
                  onChange={(e) => setForm((f) => ({ ...f, fee: e.target.value }))}
                  placeholder="50.00"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startDate">Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="link">External Link (optional)</Label>
                <Input
                  id="link"
                  value={form.link}
                  onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
                  placeholder="https://example.com"
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button onClick={onSubmit} disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

