"use client"

import { useEffect, useState } from "react"
import { StatsCard } from "@/components/admin/stats-card"
import { adminApi } from "@/lib/api"
import type { PlatformStats } from "@/lib/api"
import { Users, FileText, CreditCard, CheckCircle, Clock, TrendingUp } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [users,setusers]=useState()

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminApi.getStats()
        // console.log(response,"dcgwccddddddddddddddddddddddddd")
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
    <div className="relative p-8">
      <div className="relative -mx-8 -mt-8 mb-8 overflow-hidden rounded-sm border-b-2 border-primary/20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 p-8 ">
        {/* <div
          className="absolute inset-0 opacity-20 "
          style={{
            backgroundImage: `url('/abstract-admin-dashboard-colorful-pattern-d.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        /> */}
        <div className="relative flex items-center gap-3 mt-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary">
            <TrendingUp className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Welcome to the admin dashboard</p>
          </div>
        </div>
      </div>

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

      {!loading && !error && stats && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <StatsCard title="Total Users" value={stats.totalUsers} icon={Users} />
          <StatsCard title="Total Tests" value={stats.totalTests} icon={FileText} />
          <StatsCard title="Applications" value={stats.totalApplications} icon={CreditCard} />
          <StatsCard title="Total Payments" value={stats.totalPayments} icon={CreditCard} />
          <StatsCard
            title="Pending Payments"
            value={stats.pendingPayments}
            icon={Clock}
            description="Awaiting review"
          />
          <StatsCard
            title="Approved Payments"
            value={stats.approvedPayments}
            icon={CheckCircle}
            description="Completed"
          />
        </div>
      )}
    </div>
  )
}
