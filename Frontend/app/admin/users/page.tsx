"use client"

import { useEffect, useState } from "react"
import { usersApi } from "@/lib/api"
import type { User } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"
import { formatDate } from "@/lib/utils/date"
import { TablePagination } from "@/components/pagination-table"

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchUsers = async () => {
    try {
      const response = await usersApi.getAll(page, 10)
      // console.log(response, "usersresponseeeeeeeeeeeeeee")
      if (response.success && response.data) {
        setUsers(response.data)
        setTotalPages(response.meta?.totalPages || 1)
      }
    } catch (err: any) {
      setError(err.message || "Failed to load users")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [page])

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <div className="p-4 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Users Management</h1>
          <p className="text-muted-foreground">Manage all registered users</p>
          <p className="mt-3"><a  href="/auth/register" className="btn px-2 bg-amber-400 rounded text-gray-500" >+Add User</a></p>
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
          <div className="rounded-lg border border-border bg-card overflow-x-hidden">
            <div className="border-b px-6 py-4 text-center">
              <h2 className="text-lg font-semibold">All Users</h2>
              <p className="text-sm text-muted-foreground">
                Total of {users.length} registered users
              </p>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-muted">
                  <tr className="border-b">
                    <th className="px-6 py-3 text-left font-medium text-muted-foreground whitespace-nowrap">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-muted-foreground whitespace-nowrap">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-muted-foreground whitespace-nowrap">
                      Profession
                    </th>
                    
                    <th className="px-6 py-3 text-left font-medium text-muted-foreground whitespace-nowrap">
                      Joined
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b last:border-0 hover:bg-muted/50 transition"
                    >
                      <td className="px-6 py-4 font-medium whitespace-nowrap">
                        {user.name}
                      </td>

                      <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                        {user.email}
                      </td>

                      <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                        {user.profession || "—"}
                      </td>

                      

                      <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                        {formatDate(user.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
