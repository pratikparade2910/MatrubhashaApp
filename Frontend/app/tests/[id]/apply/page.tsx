"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { testsApi, applicationsApi } from "@/lib/api"
import type { Test } from "@/lib/types"
import { formatDate } from "@/lib/utils/date"
import { formatCurrency } from '@/lib/utils/currency'
import { AlertCircle, Loader2, Calendar, DollarSign, CheckCircle2, ExternalLink } from "lucide-react"
import toast from "react-hot-toast"

export default function ApplyTestPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [test, setTest] = useState<Test | null>(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const response = await testsApi.getById(resolvedParams.id)
        if (response.success && response.data) {
          setTest(response.data)
        }
      } catch (err: any) {
        setError(err.message || "Failed to load test")
      } finally {
        setLoading(false)
      }
    }

    fetchTest()
  }, [resolvedParams.id])

  const handleApply = async () => {
    try {
      setApplying(true)
      const response = await applicationsApi.apply(resolvedParams.id)
      if (response.success) {
        setSuccess(true)
        toast.success("Application submitted successfully!")
        setTimeout(() => {
          router.push("/tests/my")
        }, 2000)
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to submit application")
    } finally {
      setApplying(false)
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto max-w-2xl px-4 py-12">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                </div>
                <CardTitle>Application Submitted</CardTitle>
                <CardDescription>Your application has been submitted successfully</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">Redirecting to your applications...</p>
              </CardContent>
            </Card>
          )}

          {!loading && !error && !success && test && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Apply for Test</CardTitle>
                <CardDescription>Review the test details before applying</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold">{test.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{test.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm ">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Test Period:</span>
                    <span className="font-medium">
                      {formatDate(test.startDate)}
                    </span>
                  </div>
                  {test.link && (
                    <div className="flex items-center gap-2 text-sm ">
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Test Link:</span>
                      <a
                        href={test.link.startsWith('http') ? test.link : `https://${test.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary hover:underline break-all"
                      >
                        {test.link}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm ">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Application Fee:</span>
                    <span className="font-medium">{formatCurrency(test.fee)}</span>
                  </div>
                </div>

                <Alert>
                  <AlertDescription>
                    After submitting your application, you'll need to upload payment proof to complete the process.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button onClick={() => router.back()} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleApply} disabled={applying} className="flex-1">
                    {applying ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
