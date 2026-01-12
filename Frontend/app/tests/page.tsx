"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navigation/navbar"
import { TestCard } from "@/components/tests/test-card"
import { testsApi } from "@/lib/api"
import type { Test } from "@/lib/types"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2, Search } from "lucide-react"
import { TablePagination } from "@/components/pagination-table"

export default function TestsPage() {
  const [tests, setTests] = useState<Test[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchTests = async () => {
    try {
      const response = await testsApi.getAll(page, 9)
      if (response.success && response.data) {
        setTests(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      }
    } catch (err: any) {
      setError(err.message || "Failed to load tests")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTests()
  }, [page])

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="relative overflow-hidden border-b-2 border-primary/20 bg-gradient-to-br from-accent/20 via-primary/10 to-secondary/20">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/abstract-academic-test-colorful-background-a.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container relative mx-auto px-4 py-16">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent/60">
              <Search className="h-7 w-7 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Available Tests</h1>
              <p className="mt-1 text-muted-foreground">Browse and apply for academic tests</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!loading && !error && tests.length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 py-12 text-center">
            <p className="text-muted-foreground">No tests available at the moment</p>
          </div>
        )}

        {!loading && !error && tests.length > 0 && (
          <div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tests.map((test) => (
                <TestCard key={test.id} test={test} />
              ))}
            </div>

            <div className="mt-8 rounded-lg border bg-card">
              <TablePagination
                page={page}
                totalPages={totalPages}
                onPrev={() => setPage(page - 1)}
                onNext={() => setPage(page + 1)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
