import { API_HOST, apiClient } from "./client"
import type { ApiResponse, Mark, Test, User } from "../types"

const mapTest = (test?: any): Test | undefined =>
  test
    ? {
        id: test.id,
        title: test.title,
        description: test.description,
        fee: test.fee,
        startDate: test.date || "",
        link: test.link|| "",
        isActive: test.date ? new Date(test.date) > new Date() : true,
        createdAt: test.createdAt,
     
      }
    : undefined

const mapUser = (user?: any): User | undefined =>
  user
    ? {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role?.toLowerCase?.() || user.role,
        createdAt: user.createdAt,
      }
    : undefined

const mapMark = (mark: any): Mark => ({
  id: mark?.id,
  userId: mark?.userId,
  testId: mark?.testId,
  fileUrl: mark?.fileUrl?.startsWith("http") ? mark.fileUrl : (() => {
    const path = mark?.fileUrl || "";
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${API_HOST}${normalizedPath}`;
  })(),
  score: mark?.score,
isVerified: Boolean(mark?.verifiedByAdmin),
  feedback: mark?.feedback,
  uploadedAt: mark?.uploadedAt,
  test: mapTest(mark?.test),
  user: mapUser(mark?.user),
})

export const marksApi = {
  upload: (testId: string, file: File ,score:number) => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("score", score.toString())
    formData.append("testId", testId)

    return apiClient<ApiResponse<Mark>>("/marks/upload", {
      method: "POST",
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
      mapData: (payload) => ({
        success: true,
        data: mapMark(payload.mark || payload),
        message: payload.message,
      }),
    })
  },

  getById: (id: string) =>
    apiClient<ApiResponse<Mark>>(`/marks/${id}`, {
      mapData: (payload) => ({
        success: true,
        data: mapMark(payload.mark || payload),
      }),
    }),

  verify: (id: string, data: { score: number; feedback?: string }) =>
    apiClient<ApiResponse<Mark>>(`/marks/${id}`, {
      method: "PUT",
      body: JSON.stringify({ score: data.score }),
      mapData: (payload) => {
        console.log('Verify response:', payload);
        return {
          success: true,
          data: mapMark(payload.mark || payload),
          message: payload.message,
        };
      },
    }),

      approve: (
    id: string,
    data?: { score?: number; feedback?: string }
  ) =>
    apiClient<ApiResponse<Mark>>(`/marks/${id}/verify`, {
      method: "PUT",
      body: JSON.stringify({
        score: data?.score,
        feedback: data?.feedback,
      }),
      mapData: (payload) => ({
        success: true,
        data: mapMark(payload.mark || payload),
        message: payload.message || "Marks verified successfully",
      }),
    }),

  reject: (id: string, feedback?: string) =>
    apiClient<ApiResponse<Mark>>(`/marks/${id}/reject`, {
      method: "PUT",
      body: JSON.stringify({ feedback }),
      mapData: (payload) => ({
        success: true,
        data: mapMark(payload.mark || payload),
        message: payload.message || "Marks rejected",
      }),
    }),

  getAll: (page=1,limit=10) =>
    apiClient<ApiResponse<Mark[]>>(`/marks?page=${page}&limit=${limit}`, {
      mapData: (payload) => ({
        success: true,
        data: (payload.data || []).map(mapMark),
        meta:payload.meta
      }),
    }),

    deleteMark: (id: string) =>
    apiClient<{ message: string }>(`/marks/${id}`, {
      method: "DELETE",
      mapData: (payload) => ({
        success: true,
        data: undefined,
        message: payload.message || "Mark deleted successfully",
      }),
    }),
}


  


