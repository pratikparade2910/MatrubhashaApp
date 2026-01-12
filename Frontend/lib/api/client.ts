const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://192.168.1.118:3000/api"
export const API_HOST = API_BASE_URL.replace(/\/api$/, "")

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

interface FetchOptions extends RequestInit {
  params?: Record<string, string>
  mapData?: (payload: any) => any
  skipAuth?: boolean
}

const getToken = () => {
  if (typeof window === "undefined") return null
  return localStorage.getItem("token")
}

const buildUrl = (endpoint: string, params?: Record<string, string>) => {
  let url = `${API_BASE_URL}${endpoint}`
  if (params) {
    const searchParams = new URLSearchParams(params)
    url += `?${searchParams.toString()}`
  }
  return url
}

export async function apiClient<T = any>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { params, mapData, skipAuth, ...fetchOptions } = options

  const url = buildUrl(endpoint, params)
  const token = getToken()
  const isFormData = typeof FormData !== "undefined" && fetchOptions.body instanceof FormData

  const baseHeaders: HeadersInit =
    isFormData
      ? {}
      : {
          "Content-Type": "application/json",
        }

  const headers: HeadersInit = {
    ...baseHeaders,
    ...fetchOptions.headers,
    ...(token && !skipAuth ? { Authorization: `Bearer ${token}` } : {}),
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
    credentials: fetchOptions.credentials ?? "include",
    cache: fetchOptions.cache ?? "no-store",
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new ApiError(payload.message || payload.error || "An error occurred", response.status, payload)
  }

  const mapped = mapData ? mapData(payload) : payload

  if (mapped && typeof mapped === "object" && !("success" in mapped)) {
    return { success: true, data: mapped, message: payload?.message } as T
  }

  return mapped as T
}
