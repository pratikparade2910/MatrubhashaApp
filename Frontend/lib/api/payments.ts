import { API_HOST, apiClient } from "./client"
import type { ApiResponse, Payment, Test, User } from "../types"

const mapTest = (test?: any): Test | undefined =>
  test
    ? {
        id: test.id,
        title: test.title,
        description: test.description,
        fee: test.fee,
        startDate: test.date || "",
        endDate: test.date || "",
        isActive: test.date ? new Date(test.date) > new Date() : true,
        createdAt: test.createdAt,
        link: test.link,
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

const toAbsoluteUrl = (path?: string) => {
  if (!path) {
    console.warn('toAbsoluteUrl called with empty path');
    return undefined;
  }
  if (path.startsWith("http")) {
    console.log('URL already absolute:', path);
    return path;
  }
  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_HOST}${normalizedPath}`;
  console.log('Converted relative URL:', path, '→', url);
  return url;
}

const mapPayment = (payment: any): Payment => {
  const proofUrl = toAbsoluteUrl(payment?.screenshotUrl || payment?.proofUrl);
  // console.log('Mapping payment:', {
  //   screenshotUrl: payment?.screenshotUrl,
  //   proofUrl: payment?.proofUrl,
  //   finalUrl: proofUrl
  // });
  return {
    id: payment?.id,
    userId: payment?.userId,
    testId: payment?.testId,
    applicationId: payment?.applicationId,
    amount: payment?.amount ?? payment?.test?.fee ?? 0,
    proofUrl,
    status: payment?.status,
    createdAt: payment?.createdAt,
    updatedAt: payment?.updatedAt,
    test: mapTest(payment?.test),
    user: mapUser(payment?.user),
  };
}

export const paymentsApi = {
  upload: (testId: string, file: File) => {
    const formData = new FormData()
    formData.append("screenshot", file)
    formData.append("testId", testId)

    return apiClient<ApiResponse<Payment>>("/payments/upload-proof", {
      method: "POST",
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
      mapData: (payload) => ({
        success: true,
        data: mapPayment(payload.proof || payload),
        message: payload.message,
      }),
    })
  },

  getMyPayments: () =>
    apiClient<ApiResponse<Payment[]>>("/payments/my-payments", {
      mapData: (payload) => {
        console.log('My payments response:', payload);
        return {
          success: true,
          data: (payload.payments || []).map((p: any) => {
            const mapped = mapPayment(p);
            // console.log('Mapped my payment:', p, '→', mapped);
            return mapped;
          }),
        };
      },
    }),

  getAll: (page=1,limit=10) =>
    apiClient<ApiResponse<Payment[]>>(`/admin/payments?page=${page}&limit=${limit}`, {
      mapData: (payload) => {
        // console.log('Payments response:', payload);
        return {
          success: true,
          data: (payload.data || []).map((p: any) => {
            const mapped = mapPayment(p);
            // console.log('Mapped payment:', p, '→', mapped);
            return mapped;
          }),
          meta:payload.meta
        };
      },
    }),

  updateStatus: (id: string, status: "APPROVED" | "REJECTED") =>
    apiClient<ApiResponse<Payment>>(`/admin/payments/${id}/${status === "APPROVED" ? "approve" : "reject"}`, {
      method: "PUT",
      mapData: (payload) => ({
        success: true,
        data: mapPayment(payload.proof || payload),
        message: payload.message,
      }),
    }),

    deletePayment: (id: string) =>
    apiClient<{ message: string }>(`/admin/payments/${id}`, {
      method: "DELETE",
      mapData: (payload) => ({
        success: true,
        data: undefined,
        message: payload.message || "Payment deleted successfully",
      }),
    }),
}
