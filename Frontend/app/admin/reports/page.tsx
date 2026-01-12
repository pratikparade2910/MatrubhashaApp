"use client"

import { useEffect, useState } from "react"
import { StatsCard } from "@/components/admin/stats-card"
import { adminApi } from "@/lib/api"
import type { PlatformStats } from "@/lib/api"
import { Users, FileText, CreditCard, TrendingUp } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminReportsPage() {
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminApi.getStats()
        if (response.success && response.data) {
          setStats(response.data)
        }
      } catch (err: any) {
        setError(err.message || "Failed to load statistics")
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Platform Reports</h1>
        <p className="text-muted-foreground">View platform statistics and analytics</p>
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

      {!loading && !error && stats && (
        <>
          <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard title="Total Users" value={stats.totalUsers} icon={Users} />
            <StatsCard title="Total Tests" value={stats.totalTests} icon={FileText} />
            <StatsCard title="Applications" value={stats.totalApplications} icon={CreditCard} />
            <StatsCard title="Payments" value={stats.totalPayments} icon={TrendingUp} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Payment Overview</CardTitle>
              <CardDescription>Breakdown of payment statuses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Pending Payments</span>
                  <span className="font-bold text-warning">{stats.pendingPayments}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Approved Payments</span>
                  <span className="font-bold text-success">{stats.approvedPayments}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total Revenue</span>
                  <span className="font-bold">${(stats.approvedPayments * 50).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
