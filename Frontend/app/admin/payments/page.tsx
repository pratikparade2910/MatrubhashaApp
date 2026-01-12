"use client"

import { useEffect, useState } from "react"
import { paymentsApi } from "@/lib/api"
import type { Payment } from "@/lib/types"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/status-badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

import {
  AlertCircle,
  Loader2,
  ExternalLink,
  Check,
  X,
  Trash2,
} from "lucide-react"

import { formatDate } from "@/lib/utils/date"
import { formatCurrency } from "@/lib/utils/currency"
import { TablePagination } from "@/components/pagination-table"
import toast from "react-hot-toast"

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1) 

  const fetchPayments = async () => {
    try {
      const response = await paymentsApi.getAll(page,10)
      // console.log('Payments fetched:', response);
      if (response.success && response.data) {
        setPayments(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      }
    } catch (err: any) {
      console.error('Fetch error:', err);
      setError(err.message || "Failed to load payments")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPayments()
  }, [page])

  const handleUpdateStatus = async (
    id: string,
    status: "APPROVED" | "REJECTED"
  ) => {
    try {
      await paymentsApi.updateStatus(id, status)
      toast.success(`Payment ${status.toLowerCase()}`)
      fetchPayments()
    } catch (err: any) {
      toast.error(err.message || "Failed to update payment status")
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this payment record?")) return

    try {
      await paymentsApi.deletePayment(id)
      toast.success("Payment deleted successfully")
      setPayments((prev) => prev.filter((p) => p.id !== id))
    } catch (err: any) {
      toast.error(err.message || "Failed to delete payment")
    }
  }

  return (
    <div className="min-h-screen w-full">
      <div className="p-4 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Payments Management</h1>
          <p className="text-muted-foreground">
            Review and approve payment submissions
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
              <h2 className="text-lg font-semibold">All Payments</h2>
              <p className="text-sm text-muted-foreground">
                Total of {payments.length} payments
              </p>
            </div>

            <div className="w-full overflow-x-auto">
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">Test</TableHead>
                    <TableHead className="whitespace-nowrap">User</TableHead>
                    <TableHead className="whitespace-nowrap">Amount</TableHead>
                    <TableHead className="whitespace-nowrap">Status</TableHead>
                    <TableHead className="whitespace-nowrap">Submitted</TableHead>
                    <TableHead className="whitespace-nowrap">Proof</TableHead>
                    <TableHead className="whitespace-nowrap">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium whitespace-nowrap">
                        {payment.test?.title || "—"}
                      </TableCell>

                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        <div className="flex flex-col">
                          <span>{payment.user?.name}</span>
                          <span className="text-xs">{payment.user?.email}</span>
                        </div>
                      </TableCell>

                      <TableCell className="font-medium whitespace-nowrap">
                        {formatCurrency(
                          payment.amount ?? payment.test?.fee ?? 0
                        )}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        <StatusBadge status={payment.status} />
                      </TableCell>

                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        {formatDate(payment.createdAt)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        {payment.proofUrl ? (
                          <Button variant="outline" size="sm" asChild>
                            <a
                              href={payment.proofUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View
                            </a>
                          </Button>
                        ) : (
                          "—"
                        )}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {payment.status === "PENDING" ? (
                            <>
                              <Button
                                size="sm"
                                onClick={() =>
                                  handleUpdateStatus(payment.id, "APPROVED")
                                }
                              >
                                <Check className="mr-2 h-4 w-4" />
                                Approve
                              </Button>

                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() =>
                                  handleUpdateStatus(payment.id, "REJECTED")
                                }
                              >
                                <X className="mr-2 h-4 w-4" />
                                Reject
                              </Button>
                            </>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              No actions
                            </span>
                          )}

                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(payment.id)}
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
