import { apiClient } from "./client"
import type { ApiResponse, TestApplication } from "../types"

const mapApplication = (application: any): TestApplication => ({
  id: application?.id,
  userId: application?.userId,
  testId: application?.testId,
  status: application?.paymentStatus || application?.status || "PENDING",
  appliedAt: application?.appliedAt,
  test: application?.test
    ? {
        id: application.test.id,
        title: application.test.title,
        description: application.test.description,
        fee: application.test.fee,
        startDate: application.test.date || "",
        link: application.test.link|| "",
        isActive: application.test.date ? new Date(application.test.date) > new Date() : true,
        createdAt: application.test.createdAt,
    
      }
    : undefined,
  user: application?.user,
})

export const applicationsApi = {
  getMyApplications: () =>
    apiClient<ApiResponse<TestApplication[]>>("/tests/my-tests", {
      mapData: (payload) => ({
        success: true,
        data: (payload.applications || payload.tests || []).map(mapApplication),
      }),
    }),

  apply: (testId: string) =>
    apiClient<ApiResponse<TestApplication>>("/tests/apply", {
      method: "POST",
      body: JSON.stringify({ testId }),
      mapData: (payload) => ({
        success: true,
        data: mapApplication(payload.application || payload),
        message: payload.message,
      }),
    }),

  getAll: (page=1,limit=10) =>
    apiClient<ApiResponse<TestApplication[]>>(`/admin/applications?page=${page}&limit=${limit}`, {
      mapData: (payload) => ({
        success: true,
        data: (payload.applications || []).map(mapApplication),
        meta:payload.meta
      }),
    }),
}
