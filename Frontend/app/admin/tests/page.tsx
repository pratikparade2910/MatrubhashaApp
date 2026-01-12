"use client"

import { useEffect, useState } from "react"
import { testsApi } from "@/lib/api"
import type { Test } from "@/lib/types"
import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2, Plus, Trash2, Edit} from "lucide-react"
import { formatDate} from "@/lib/utils/date"
import {formatCurrency } from '@/lib/utils/currency'
import Link from "next/link"
import toast from "react-hot-toast"
import { TableBody, TableCell, TableHead, TableHeader, TableRow,Table } from "@/components/ui/table"

export default function AdminTestsPage() {
  const [tests, setTests] = useState<Test[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchTests = async () => {
    try {
      const response = await testsApi.getAll()
      // console.log(response, "testsresponseeeeeeeeeeeeeee")
      if (response.success && response.data) {
        setTests(response.data)
      }
    } catch (err: any) {
      setError(err.message || "Failed to load tests")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTests()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this test?")) return

    try {
      await testsApi.delete(id)
      toast.success("Test deleted successfully")
      fetchTests()
    } catch (err: any) {
      toast.error(err.message || "Failed to delete test")
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tests Management</h1>
          <p className="text-muted-foreground">Create and manage academic tests</p>
        </div>
        <Button asChild>
          <Link href="/admin/tests/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Test
          </Link>
        </Button>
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

      {!loading && !error && (
  <div className="rounded-lg border bg-card">
    <div className="border-b px-6 py-4 text-center">
      <h2 className="text-lg font-semibold">All Tests</h2>
      <p className="text-sm text-muted-foreground">
        Total of {tests.length} tests
      </p>
    </div>

    <Table className="min-w-[1000px]">
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Description</TableHead>
          {/* <TableHead>Status</TableHead> */}
          <TableHead>Duration</TableHead>
          <TableHead>Fee</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {tests.map((test) => (
          <TableRow key={test.id}>
            <TableCell className="font-medium">
              {test.title}
            </TableCell>

            <TableCell className="text-muted-foreground max-w-[250px] truncate">
              {test.description}
            </TableCell>

              {/* <TableCell>
                <StatusBadge
                  status={test.isActive ? "APPROVED"}
                />
              </TableCell> */}

            <TableCell className="text-muted-foreground">
              {formatDate(test.startDate)} – {formatDate(test.startDate)}
            </TableCell>

            <TableCell className="font-medium">
              {formatCurrency(test.fee)}
            </TableCell>

            {/* ✅ Actions column */}
            <TableCell className="text-right">
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="icon" asChild>
                  <Link href={`/admin/tests/${test.id}/edit`}>
                    <Edit className="h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => handleDelete(test.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
)}

    </div>
  )
}
