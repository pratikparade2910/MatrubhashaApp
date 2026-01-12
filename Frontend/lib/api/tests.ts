import { apiClient } from "./client"
import type { ApiResponse, Test } from "../types"

const mapTest = (test: any): Test => {
  const dateValue = test?.date || test?.startDate || test?.endDate
  return {
    id: test?.id,
    title: test?.title,
    description: test?.description,
    fee: test?.fee,
    startDate: dateValue || "",
    endDate: dateValue || "",
    isActive: dateValue ? new Date(dateValue) > new Date() : true,
    createdAt: test?.createdAt,
    link: test?.link,
  }
}

export const testsApi = {
  getAll: (page=1,limit=10) =>
    apiClient<ApiResponse<Test[]>>(`/tests?page=${page}&limit=${limit}`, {
      mapData: (payload) => ({
        success: true,
        data: (payload.data || []).map(mapTest),
        meta:payload.meta
      }),
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<Test>>(`/tests/${id}`, {
      mapData: (payload) => ({
        success: true,
        data: mapTest(payload.test || payload),
      }),
    }),

  create: (data: Partial<Test>) =>
    apiClient<ApiResponse<Test>>("/admin/tests", {
      method: "POST",
      body: JSON.stringify({
        title: data.title,
        description: data.description,
        fee: data.fee,
        date: data.startDate || data.endDate,
        link: data.link,
      }),
      mapData: (payload) => ({
        success: true,
        data: mapTest(payload.test || payload),
        message: payload.message,
      }),
    }),

  update: (id: string, data: Partial<Test>) =>
    apiClient<ApiResponse<Test>>(`/admin/test/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: data.title,
        description: data.description,
        fee: data.fee,
        date: data.startDate || data.endDate,
        link: data.link,
      }),
      mapData: (payload) => ({
        success: true,
        data: mapTest(payload.test || payload),
        message: payload.message,
      }),
    }),

  delete: (id: string) =>
    apiClient<ApiResponse>(`/admin/test/${id}`, {
      method: "DELETE",
      mapData: (payload) => ({
        success: true,
        data: payload,
        message: payload.message || "Deleted",
      }),
    }),
}
