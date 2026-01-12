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
import { paymentsApi, marksApi, applicationsApi } from "@/lib/api"
import type { Payment, TestApplication } from "@/lib/types"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import toast from "react-hot-toast"

export default function UploadMarksPage() {
  const [approvedTests, setApprovedTests] = useState<TestApplication[]>([])
  const [selectedTest, setSelectedTest] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const [score, setScore] = useState("")


  useEffect(() => {
    const fetchApprovedTests = async () => {
      try {
        const [paymentsResponse, applicationsResponse] = await Promise.all([
          paymentsApi.getMyPayments(),
          applicationsApi.getMyApplications(),
        ])

        if (paymentsResponse.success && applicationsResponse.success) {
          const approvedPayments = paymentsResponse.data?.filter((p: Payment) => p.status === "APPROVED") || []
          const approvedTestIds = new Set(approvedPayments.map((p: Payment) => p.testId))
          const approved =
            applicationsResponse.data?.filter((app: TestApplication) => approvedTestIds.has(app.testId)) || []
          setApprovedTests(approved)
        }
      } catch (err: any) {
        setError(err.message || "Failed to load approved tests")
      } finally {
        setLoading(false)
      }
    }

    fetchApprovedTests()
  }, [])

  const handleUpload = async () => {
  if (!selectedTest) {
    toast.error("Please select a test")
    return
  }

  if (!file) {
    toast.error("Please upload your marksheet")
    return
  }

  if (!score) {
    toast.error("Please enter your score")
    return
  }

  try {
    setUploading(true)
    const response = await marksApi.upload(selectedTest,
       file, 
       Number(score))

    if (response.success) {
      setSuccess(true)
      toast.success("Marks uploaded successfully!")
      setTimeout(() => {
        router.push("/tests/my")
      }, 2000)
    }
  } catch (err: any) {
    toast.error(err.message || "Failed to upload marks")
  } finally {
    setUploading(false)
  }
}


  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto max-w-2xl px-4 py-12">
          <h1 className="mb-8 text-4xl font-bold">Upload Test Marks</h1>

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
                <CardTitle>Marks Uploaded</CardTitle>
                <CardDescription>Your submission will be reviewed and scored</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">Redirecting...</p>
              </CardContent>
            </Card>
          )}

          {!loading && !success && (
            <>
              {approvedTests.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">
                      No approved tests found. Complete payment for your applications first.
                    </p>
                    <Button className="mt-4" asChild onClick={() => router.push("/payments/my")}>
                      <span>View Payments</span>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Test Marks</CardTitle>
                    <CardDescription>Select the test and upload your completed work</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="test">Select Test</Label>
                      <select
                        id="test"
                        value={selectedTest}
                        onChange={(e) => setSelectedTest(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Select a test...</option>
                        {approvedTests.map((app) => (
                          <option key={app.testId} value={app.testId}>
                            {app.test?.title}
                          </option>
                        ))}
                      </select>

<div className="space-y-2">
  <Label htmlFor="score">  Percentage Scored</Label>
  <input
    id="score"
    type="number"
    min="0"
    value={score}
    onChange={(e) => setScore(e.target.value)}
    placeholder="Enter your score"
    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    required
  />
</div>
                      </div>
                    <div className="space-y-2">
                      <Label>Test Submission</Label>
                      <FileUpload onFileSelect={setFile} accept="image/*,.pdf" />
                    </div>

                    <Alert>
                      <AlertDescription>
                        Upload your completed test work as a PDF or clear images. Ensure all pages are readable.
                      </AlertDescription>
                    </Alert>

                    <Button onClick={handleUpload} disabled={uploading || !selectedTest || !file ||!score} className="w-full">
                      {uploading ? "Uploading..." : "Upload Marks"}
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
