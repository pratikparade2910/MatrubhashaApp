"use client"

import { use, useEffect, useState } from "react"
import { Navbar } from "@/components/navigation/navbar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { marksApi } from "@/lib/api"
import type { Mark } from "@/lib/types"
import { formatDate } from "@/lib/utils/date"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2, ExternalLink, CheckCircle2, Clock } from "lucide-react"

export default function ViewMarksPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [mark, setMark] = useState<Mark | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchMark = async () => {
      try {
        const response = await marksApi.getById(resolvedParams.id)
        if (response.success && response.data) {
          setMark(response.data)
        }
      } catch (err: any) {
        setError(err.message || "Failed to load marks")
      } finally {
        setLoading(false)
      }
    }

    fetchMark()
  }, [resolvedParams.id])

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto max-w-3xl px-4 py-12">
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

          {!loading && !error && mark && (
            <>
              <div className="mb-8">
                <h1 className="text-4xl font-bold">Test Marks</h1>
                <p className="mt-2 text-muted-foreground">{mark.test?.title}</p>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>Submission Details</CardTitle>
                        <CardDescription>Uploaded on {formatDate(mark.uploadedAt)}</CardDescription>
                      </div>
                      {mark.isVerified ? (
                        <Badge variant="success" className="flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </Badge>
                      ) : (
                        <Badge variant="warning" className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Pending Review
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mark.isVerified && mark.score !== undefined && (
                      <div className="rounded-lg bg-success/10 p-6 text-center">
                        <p className="text-sm text-muted-foreground">Your Score</p>
                        <p className="mt-2 text-4xl font-bold text-success">{mark.score}</p>
                      </div>
                    )}

                    {mark.feedback && (
                      <div className="space-y-2">
                        <h3 className="font-semibold">Feedback</h3>
                        <p className="text-sm text-muted-foreground">{mark.feedback}</p>
                      </div>
                    )}

                    {!mark.isVerified && (
                      <Alert>
                        <AlertDescription>
                          Your submission is being reviewed. You'll be notified once scored.
                        </AlertDescription>
                      </Alert>
                    )}

                    {mark.fileUrl && (
                      <Button variant="outline" asChild>
                        <a href={mark.fileUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Submission
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
