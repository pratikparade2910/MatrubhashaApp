"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navigation/navbar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { paymentsApi } from "@/lib/api"
import type { Payment } from "@/lib/types"
import { formatDate } from "@/lib/utils/date"
import { formatCurrency} from'@/lib/utils/currency'
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2, ExternalLink } from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function MyPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await paymentsApi.getMyPayments()
        // console.log('My payments fetched:', response);
        if (response.success && response.data) {
          setPayments(response.data)
        }
      } catch (err: any) {
        console.error('Fetch error:', err);
        setError(err.message || "Failed to load payments")
      } finally {
        setLoading(false)
      }
    }

    fetchPayments()
  }, [])

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-12">
          <div className="mb-8 flex gap-3 justify-center items-center">
            <h1 className="text-4xl font-bold">My Payments</h1>
            <p className="mt-2 text-muted-foreground">Track your payment submissions and status</p>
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

          {!loading && !error && payments.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No payment records found</p>
                <Button className="mt-4" asChild>
                  <Link href="/payments/upload">Upload Payment Proof</Link>
                </Button>
              </CardContent>
            </Card>
          )}

         {!loading && !error && payments.length > 0 && (
  <div className="rounded-lg border bg-card flex gap-3 justify-center items-center">
    <div className="border-b px-6 py-4">
      <h2 className="text-lg font-semibold">Your Payments</h2>
      <p className="text-sm text-muted-foreground">
        Total of {payments.length} payments
      </p>
    </div>

    <Table className="min-w-[900px]">
      <TableHeader>
        <TableRow>
          <TableHead>Test</TableHead>
          <TableHead>Submitted On</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Message</TableHead>
          <TableHead>Proof</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {payments.map((payment) => (
          <TableRow key={payment.id}>
            {/* Test */}
            <TableCell className="font-medium">
              {payment.test?.title}
            </TableCell>

            {/* Date */}
            <TableCell className="text-muted-foreground">
              {formatDate(payment.createdAt)}
            </TableCell>

            {/* Amount */}
            <TableCell className="font-medium">
              {formatCurrency(payment.amount ?? payment.test?.fee ?? 0)}
            </TableCell>

            {/* Status */}
            <TableCell>
              <StatusBadge status={payment.status} />
            </TableCell>

            {/* Message */}
            <TableCell className="max-w-[260px]">
              {payment.status === "APPROVED" && (
                <span className="text-sm text-success">
                  Payment approved. Upload your marks. <br />if uploaded marks already, ok.
                </span>
              )}

              {payment.status === "REJECTED" && (
                <span className="text-sm text-destructive">
                  Payment rejected. Upload valid proof.
                </span>
              )}

              {payment.status === "PENDING" && (
                <span className="text-sm text-muted-foreground">
                  Awaiting review
                </span>
              )}
            </TableCell>

            {/* Proof */}
            <TableCell>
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
                <span className="text-sm text-muted-foreground">Not uploaded</span>
              )}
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
