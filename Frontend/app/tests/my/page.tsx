"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navigation/navbar"
import { ProtectedRoute } from "@/components/auth/protected-route"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { applicationsApi } from "@/lib/api"
import type { TestApplication } from "@/lib/types"
import { formatDate } from "@/lib/utils/date"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function MyTestsPage() {
  const [applications, setApplications] = useState<TestApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await applicationsApi.getMyApplications()
        if (response.success && response.data) {
          setApplications(response.data)
        }
      } catch (err: any) {
        setError(err.message || "Failed to load applications")
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold">My Applications</h1>
            <p className="mt-2 text-muted-foreground">Track your test applications and status</p>
          </div>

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
{!loading && !error && applications.length > 0 && (
  <div className="rounded-lg border bg-card">
    <div className="border-b px-6 py-4  flex gap-3 justify-center items-center">
      <h2 className="text-lg font-semibold">My Applications</h2>
      <p className="text-sm text-muted-foreground">
        Total of {applications.length} applications
      </p>
    </div>

    {/* apply lines to table */}

    <Table className="min-w-[900px] border  ">
      <TableHeader className="text-bold text-center">
        <TableRow>
            <TableHead>Test</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Applied On</TableHead>
          <TableHead>Status</TableHead>
          
        </TableRow>
      </TableHeader>

      <TableBody>
        {applications.map((application) => (
          <TableRow key={application.id}>
            <TableCell className="font-medium">
              {application.test?.title}
            </TableCell>

            <TableCell className="text-muted-foreground max-w-[400px] truncate">
              {application.test?.description || "—"}
            </TableCell>

            <TableCell className="text-muted-foreground">
              {formatDate(application.appliedAt)}
            </TableCell>

            <TableCell>
              <StatusBadge status={application.status} />
            </TableCell>

            <TableCell className="text-right">
              {application.status === "PENDING" && (
                <Button size="sm" asChild>
                  <Link href="/payments/upload">
                    Upload Payment Proof
                  </Link>
                </Button>
              ) }
              
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
)}

        </div>
      </div>
    </ProtectedRoute>
  )
}
