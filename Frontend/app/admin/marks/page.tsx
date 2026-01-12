"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import toast from "react-hot-toast"
import { marksApi } from "@/lib/api"
import type { Mark } from "@/lib/types"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

import {
  AlertCircle,
  Loader2,
  ExternalLink,
  Trash2,
} from "lucide-react"

import { formatDate } from "@/lib/utils/date"
import { TablePagination } from "@/components/pagination-table"

export default function AdminMarksPage() {
  const [marks, setMarks] = useState<Mark[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)


  const fetchMarks = async () => {
    try {
      const response = await marksApi.getAll(page, 10)
      // console.log(response, "marksresponseeeeeeeeeeeeeee", response.data)
      if (response.data) {
        setMarks(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      }
    } catch (err: any) {
      setError(err.message || "Failed to load marks")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMarks()
  }, [page])
const handleApprove = async (id: string, score: number) => {
  try {
    await marksApi.approve(id, { score })
    toast.success("Marks approved")
    fetchMarks()
  } catch (err: any) {
    toast.error(err.message || "Failed to approve marks")
  }
}

const handleReject = async (id: string) => {
  if (!confirm("Reject this marksheet? This will delete it.")) return

  try {
    await marksApi.reject(id)
    toast.success("Marks rejected")
    setMarks(prev => prev.filter(m => m.id !== id))
  } catch (err: any) {
    toast.error(err.message || "Failed to reject marks")
  }
}

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete these marks?")) return

    try {
      await marksApi.deleteMark(id)
      toast.success("Marks deleted successfully")
      setMarks((prev) => prev.filter((m) => m.id !== id))
    } catch (err: any) {
      toast.error(err.message || "Failed to delete marks")
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <div className="p-4 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Marks Management</h1>
          <p className="text-muted-foreground">
            Review and score student submissions
          </p>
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
          <div className="rounded-lg border bg-card overflow-hidden">
            <div className="border-b px-6 py-4">
              <h2 className="text-lg font-semibold">Marks Submissions</h2>
              <p className="text-sm text-muted-foreground">
                Total of {marks.length} submissions
              </p>
            </div>

            <div className="w-full ">
              <Table className="min-w-[900px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Test</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Submission</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {marks.map((mark) => (
                    <TableRow key={mark.id}>
                      <TableCell className="font-medium">
                        {mark.test?.title || "—"}
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        <div className="flex flex-col">
                          <span>{mark.user?.name}</span>
                          <span className="text-xs">{mark.user?.email}</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        {formatDate(mark.uploadedAt)}
                      </TableCell>

                      <TableCell>
  <div className="flex items-center gap-2">
    {!mark.isVerified ? (
      <>
        {/* <Button
          size="sm"
          onClick={() => handleApprove(mark.id, Number(mark.score))}
        >
          Approve
        </Button> */}

        <Button
          size="sm"
          variant="destructive"
          onClick={() => handleReject(mark.id)}
        >
          Reject
        </Button>
      </>
    ) : (
      <Badge variant="success">Approved</Badge>
    )}
  </div>
</TableCell>

                   <TableCell>
                        {mark.score !== null ? mark.score : "Not Scored"}
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={mark.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View
                          </a>
                        </Button>
                      </TableCell>
                      

                      <TableCell>
                        <div className="flex items-center gap-2">
                          {!mark.isVerified && (
                            <Button size="sm" asChild>
                              <Link href={`/admin/marks/${mark.id}/verify`}>
                              Verify  Score
                              </Link>
                            </Button>
                          )}

                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(mark.id)}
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

            <TablePagination
              page={page}
              totalPages={totalPages}
              onPrev={() => setPage(page - 1)}
              onNext={() => setPage(page + 1)}
            />
          </div>
        )}
      </div>
    </div>
  )
}
