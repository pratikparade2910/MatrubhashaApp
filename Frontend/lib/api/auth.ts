import { apiClient } from "./client"
import type { ApiResponse, User } from "../types"

export interface RegisterData {
  email: string
  password: string
  name: string
  profession?: string
}

export interface LoginData {
  email: string
  password: string
}

export interface ForgotPasswordData {
  email: string
}

export interface ResetPasswordData {
  token: string
  password: string
}

const mapUser = (user?: any): User | undefined =>
  user
    ? {
        id: user.id,
        email: user.email,
        name: user.name,
        profession: user.profession,
        role: user.role?.toLowerCase?.() || user.role,
        createdAt: user.createdAt,
      }
    : undefined

export const authApi = {
  register: (data: RegisterData) =>
    apiClient<ApiResponse<User>>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ ...data, profession: data.profession?.toUpperCase() }),
      mapData: (payload) => ({
        success: true,
        data: mapUser(payload.user),
        message: payload.message,
      }),
    }),

  login: async (data: LoginData) => {
    const response = await apiClient<ApiResponse<User> & { token?: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
      mapData: (payload) => ({
        success: true,
        data: mapUser(payload.user),
        token: payload.token,
        message: payload.message,
      }),
    })

    if (typeof window !== "undefined" && response.token) {
      localStorage.setItem("token", response.token)
    }

    return response
  },

  logout: async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token")
    }
    return { success: true } as ApiResponse
  },

  forgotPassword: (data: ForgotPasswordData) =>
    apiClient<ApiResponse>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  resetPassword: (data: ResetPasswordData) =>
    apiClient<ApiResponse>("/auth/reset-password", {
      method: "PUT",
      body: JSON.stringify({ token: data.token, newPassword: data.password }),
    }),

  me: () =>
    apiClient<ApiResponse<User>>("/auth/me", {
      mapData: (payload) => ({
        success: true,
        data: mapUser(payload.user),
      }),
    }),
}
