import { apiClient } from "./client"
import type { ApiResponse, User } from "../types"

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

export const usersApi = {
  getProfile: () =>
    apiClient<ApiResponse<User>>("/users/profile", {
      mapData: (payload) => ({
        success: true,
        data: mapUser(payload.user || payload),
      }),
    }),

  updateProfile: (data: Partial<User>) =>
    apiClient<ApiResponse<User>>("/users/profile", {
      method: "PUT",
      body: JSON.stringify(data),
      mapData: (payload) => ({
        success: true,
        data: mapUser(payload.user || payload),
        message: payload.message,
      }),
    }),

  getAll: (page=1,limit=10) =>
    apiClient<ApiResponse<User[]>>(`/admin/users?page=${page}&limit=${limit}`, {
      mapData: (payload) => ({
        success: true,
        data: (payload.data || []).map(mapUser) as User[],
        meta: payload.meta,
      }),
    }),


}
