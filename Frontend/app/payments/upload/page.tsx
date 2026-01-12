"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { FileUpload } from "@/components/file-upload"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { applicationsApi, paymentsApi } from "@/lib/api"
import type { TestApplication } from "@/lib/types"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import toast from "react-hot-toast"

export default function UploadPaymentPage() {
  const [applications, setApplications] = useState<TestApplication[]>([])
  const [selectedTestId, setSelectedTestId] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await applicationsApi.getMyApplications()
        if (response.success && response.data) {
          // Filter applications where user can upload payment: PENDING or REJECTED
          const uploadable = response.data.filter((app) => app.status === "PENDING" || app.status === "REJECTED")
          setApplications(uploadable)
        }
      } catch (err: any) {
        setError(err.message || "Failed to load applications")
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  const handleUpload = async () => {
    if (!selectedTestId || !file) {
      toast.error("Please select an application and upload a file")
      return
    }

    try {
      setUploading(true)
      const response = await paymentsApi.upload(selectedTestId, file)
      if (response.success) {
        setSuccess(true)
        toast.success("Payment proof uploaded successfully!")
        setTimeout(() => {
          router.push("/payments/my")
        }, 2000)
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to upload payment proof")
    } finally {
      setUploading(false)
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto max-w-2xl px-4 py-12">
          <h1 className="mb-8 text-4xl font-bold">Upload Payment Proof</h1>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}

          {success && (
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                </div>
                <CardTitle>Payment Proof Uploaded</CardTitle>
                <CardDescription>Your payment will be reviewed by our team</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">Redirecting...</p>
              </CardContent>
            </Card>
          )}

          {!loading && !success && (
            <>
              {applications.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">No pending applications found</p>
                    <Button className="mt-4" asChild onClick={() => router.push("/tests")}>
                      <span>Browse Tests</span>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Payment Proof</CardTitle>
                    <CardDescription>Select the application and upload your payment proof</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="application">Select Application</Label>
                      <select
                        id="application"
                        value={selectedTestId}
                        onChange={(e) => setSelectedTestId(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Select an application...</option>
                        {applications.map((app) => (
                          <option key={app.id} value={app.testId}>
                            {app.test?.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label>Payment Proof</Label>
                      <FileUpload onFileSelect={setFile} accept="image/*,.pdf" />
                    </div>

                    <Alert>
                      <AlertDescription>
                        Upload a clear screenshot or PDF of your payment receipt. Supported formats: PNG, JPG, PDF
                      </AlertDescription>
                    </Alert>

                    <Button
                      onClick={handleUpload}
                      disabled={uploading || !selectedTestId || !file}
                      className="w-full"
                    >
                      {uploading ? "Uploading..." : "Upload Payment Proof"}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
