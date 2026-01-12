"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { marksApi } from "@/lib/api"
import type { Mark } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ExternalLink, Loader2 } from "lucide-react"
import toast from "react-hot-toast"
import { formatDate } from "@/lib/utils/date"

export default function VerifyMarksPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [mark, setMark] = useState<Mark | null>(null)
  const [score, setScore] = useState("")
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchMark = async () => {
      try {
        setError("")
        console.log("Fetching mark with ID:", resolvedParams.id)
        const response = await marksApi.getById(resolvedParams.id)
        console.log("Mark fetch response:", response)
        if (response.data) {
          setMark(response.data)
          setScore(response.data.score?.toString() || "")
        } else {
          setError("Mark data not found in response")
        }
      } catch (err: any) {
        console.error("Fetch error:", err)
        setError(err.message || "Failed to load mark details")
      } finally {
        setLoading(false)
      }
    }

    fetchMark()
  }, [resolvedParams.id])

  const handleVerify = async () => {
    if (!score) {
      setError("Score is required")
      return
    }

    try {
      setError("")
      setVerifying(true)
      console.log("Verifying mark with ID:", resolvedParams.id, "Score:", score)
      const response = await marksApi.approve(resolvedParams.id, {
        score: Number(score),
      })
      console.log("Verify response:", response)
      if (response.success) {
        toast.success("Marks verified successfully!")
        router.push("/admin/marks")
      } else {
        setError("Failed to verify marks")
      }
    } catch (err: any) {
      console.error("Verify error:", err)
      setError(err.message || "Failed to verify marks. Make sure the mark ID is valid.")
    } finally {
      setVerifying(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!mark) {
    return (
      <div className="p-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Mark details not found</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full p-4 sm:p-6 md:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Verify Marks</h1>
        <p className="text-sm md:text-base text-muted-foreground">Review and score the student submission</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          <Card className="w-full">
            <CardHeader className="pb-3 md:pb-4">
              <CardTitle className="text-lg md:text-xl">Student Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs md:text-sm">Student Name</Label>
                  <p className="font-medium text-sm md:text-base">{mark.user?.name || "—"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs md:text-sm">Email</Label>
                  <p className="font-medium text-xs md:text-sm break-all">{mark.user?.email || "—"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs md:text-sm">Test</Label>
                  <p className="font-medium text-sm md:text-base">{mark.test?.title || "—"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs md:text-sm">Uploaded</Label>
                  <p className="font-medium text-sm md:text-base">{formatDate(mark.uploadedAt)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader className="pb-3 md:pb-4">
              <CardTitle className="text-lg md:text-xl">Score Details</CardTitle>
              <CardDescription className="text-xs md:text-sm">Enter the score for this submission</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {error && (
                  <Alert variant="destructive" className="text-xs md:text-sm">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="score" className="text-sm md:text-base">Score</Label>
                  <Input
                    id="score"
                    type="number"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    placeholder="85"
                    className="text-sm"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
                  <Button 
                    variant="outline" 
                    onClick={() => router.back()}
                    className="text-sm md:text-base w-full sm:w-auto"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleVerify} 
                    disabled={verifying}
                    className="text-sm md:text-base w-full sm:w-auto"
                  >
                    {verifying ? "Verifying..." : "Verify Marks"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="w-full sticky top-4">
            <CardHeader className="pb-3 md:pb-4">
              <CardTitle className="text-lg md:text-xl">Marksheet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                variant="outline"
                className="w-full text-xs md:text-sm"
                asChild
              >
                <a
                  href={mark.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4 flex-shrink-0" />
                  <span>View Marksheet</span>
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
