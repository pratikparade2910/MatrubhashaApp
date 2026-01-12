import { apiClient } from './client'
import type { ApiResponse, TopStudent } from '../types'

export interface RegisterAdminData {
  email: string
  password: string
  name: string
  bootstrapKey?: string
}

export interface PlatformStats {
  totalUsers: number
  totalTests: number
  totalApplications: number
  totalPayments: number
  pendingPayments: number
  approvedPayments: number
}

const mapTopStudent = (student: any): TopStudent => ({
  id: student?.id,
  userId: student?.userId,
  testId: student?.testId,
  rank: student?.rank,
  score: student?.score,
  createdAt: student?.createdAt,
  user: student?.user,
  test: student?.test,
})

export const adminApi = {
  register: (data: RegisterAdminData) =>
    apiClient<ApiResponse>('/admin/register', {
      method: 'POST',
      body: JSON.stringify(data),
      mapData: (payload) => ({
        success: true,
        data: payload.user,
        message: payload.message,
      }),
    }),

  updateSelf: (data: Partial<{ email: string; name: string; password: string }>) =>
    apiClient<ApiResponse>('/admin/self', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  getStats: () =>
    apiClient<ApiResponse<PlatformStats>>('/admin/reports', {
      params: { _ts: Date.now().toString() }, // cache buster
      cache: 'no-store',
      mapData: (payload) => ({
        success: true,
        data: (() => {
          const s = payload.stats || payload
          return {
            totalUsers: s.users ?? s.totalUsers ?? 0,
            totalTests: s.tests ?? s.totalTests ?? 0,
            totalApplications: s.applications ?? s.totalApplications ?? 0,
            totalPayments: s.payments ?? s.totalPayments ?? 0,
            pendingPayments: s.pendingPayments ?? 0,
            approvedPayments: s.approvedPayments ?? 0,
          } satisfies PlatformStats
        })(),
      }),
    }),

  /**
   * Upload a PDF/image or fetch existing top10.
   * - If `file` is provided, POST to `/admin/extractTopstudents` with FormData.
   * - If no `file`, fallback to GET `/admin/top10`.
   */
  extractTopstudents: (testId?: string, file?: File) => {
    if (file) {
      const form = new FormData()
      form.append('file', file)

      return apiClient<ApiResponse<TopStudent[]>>('/admin/extractTopstudents', {
        method: 'POST',
        body: form,
        params: testId ? { testId } : undefined,
        mapData: (payload) => {
          const raw = payload?.top ?? payload?.scores ?? payload?.data ?? payload ?? []
          const arr = Array.isArray(raw) ? raw : []

          const normalized: TopStudent[] = arr.map((item: any) => {
            if (typeof item === 'number') {
              return {
                id: '',
                userId: '',
                testId: testId ?? '',
                rank: 0,
                score: item,
                createdAt: new Date().toISOString(),
                user: undefined,
                test: undefined,
              } as TopStudent
            }
            return mapTopStudent(item)
          })

          return {
            success: true,
            data: normalized,
            message: payload?.message,
          }
        },
      })
    }

    // fallback -> existing top10 endpoint
    return apiClient<ApiResponse<TopStudent[]>>('/admin/top10', {
      params: testId ? { testId } : undefined,
      mapData: (payload) => ({
        success: true,
        data: (payload.top || []).map(mapTopStudent),
      }),
    })
  },

  // Keep the older getter but delegate to the extractor (so callers remain compatible)
  getTopStudents: (testId?: string) => adminApi.extractTopstudents(testId),

  addTopStudent: (data: { userId: string; testId: string; rank: number; score: number }) =>
    apiClient<ApiResponse<TopStudent>>('/admin/students', {
      method: 'POST',
      body: JSON.stringify(data),
      mapData: (payload) => ({
        success: true,
        data: mapTopStudent(payload.topStudent || payload),
        message: payload.message,
      }),
    }),

  removeTopStudent: (id: string) =>
    apiClient<ApiResponse>(`/admin/students/${id}`, {
      method: 'DELETE',
      mapData: (payload) => ({
        success: true,
        data: payload,
        message: payload.message,
      }),
    }),
}
