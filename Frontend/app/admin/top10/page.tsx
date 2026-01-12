"use client"

import { useEffect, useState } from "react"
import { adminApi, testsApi } from "@/lib/api"
import type { TopStudent, Test } from "@/lib/types"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

import {
  AlertCircle,
  Loader2,
  Award,
  Trash2,
} from "lucide-react"

import toast from "react-hot-toast"

export default function AdminTop10Page() {
  const [tests, setTests] = useState<Test[]>([])
  const [topStudents, setTopStudents] = useState<TopStudent[]>([])
  const [selectedTestId, setSelectedTestId] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  /* ---------------------------------- fetch --------------------------------- */

  const fetchTests = async () => {
    const res = await testsApi.getAll()
    if (res.success && res.data) setTests(res.data)
  }

  const fetchTopStudents = async (testId?: string) => {
    const res = await adminApi.getTopStudents(testId)
    if (res.success && res.data) setTopStudents(res.data)
  }

  const init = async () => {
  try {
    setLoading(true)
    setError("")
    await fetchTests()
    setTopStudents([])         
    setSelectedTestId(null)
  } catch (err: any) {
    setError(err.message || "Failed to load leaderboard")
  } finally {
    setLoading(false)
  }
}


  useEffect(() => {
    init()
  }, [])

  /* --------------------------------- actions -------------------------------- */

  const handleTestClick = async (testId: string) => {
    setSelectedTestId(testId)
    setLoading(true)
    await fetchTopStudents(testId)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this entry?")) return
    try {
      const res = await adminApi.removeTopStudent(id)
      if (res.success) {
        toast.success("Deleted")
        fetchTopStudents(selectedTestId || undefined)
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to delete")
    }
  }

  /* ---------------------------------- UI ------------------------------------ */

  return (
    <div className="p-8 space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Top Students</h1>
        <p className="text-muted-foreground">
          View top 10 performers per test
        </p>
      </div>

      {/* Test Selector */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {tests.map((test) => {
          const active = test.id === selectedTestId
          return (
            <Card
              key={test.id}
              onClick={() => handleTestClick(test.id)}
              className={`min-w-[220px] cursor-pointer transition-all border-2
                ${active
                  ? "border-amber-500 bg-amber-50"
                  : "hover:border-amber-300"
                }
              `}
            >
              <CardHeader className="p-4">
                <CardTitle className="text-base">{test.title}</CardTitle>
                <CardDescription className="text-xs">
                  Click to view Top 10
                </CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {/* Error */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Leaderboard */}
      {!loading && !error && (
        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
            <CardDescription>
              {selectedTestId
                ? "Top 10 students for selected test"
                : "Top students across all tests"}
            </CardDescription>
          </CardHeader>

          <CardContent>
           {!selectedTestId ? (
  <p className="py-8 text-center text-muted-foreground">
    Select a test above to view Top 10 students
  </p>
) : topStudents.length === 0 ? (
  <p className="py-8 text-center text-muted-foreground">
    No top students found for this test
  </p>
) : (

              <div className="space-y-4">
                {topStudents.map((student, index) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between border-b pb-4 last:border-0"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                        <Award className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium">{student.user?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {student.test?.title}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-success">
                          {student.score}
                        </p>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>

                      <Badge>Rank #{index + 1}</Badge>

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(student.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
