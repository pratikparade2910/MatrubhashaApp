export type UserRole = "user" | "admin"

export type PaymentStatus = "PENDING" | "APPROVED" | "REJECTED"

export type ApplicationStatus = "PENDING" | "APPROVED" | "REJECTED"

export interface User {
  id: string
  email: string
  name: string
  profession?: string
  role: UserRole
  createdAt: string
}

export interface Test {
  id: string
  title: string
  description: string
  fee: number
  startDate: string
  endDate?: string
  link?: string
  isActive: boolean
  createdAt: string

}

export interface TestApplication {
  id: string
  userId: string
  testId: string
  status: ApplicationStatus
  appliedAt: string
  test?: Test
  user?: User
}

export interface Payment {
  id: string
  userId: string
  testId: string
  applicationId?: string
  amount?: number
  proofUrl?: string
  status: PaymentStatus
  createdAt: string
  updatedAt: string
  test?: Test
  user?: User
}

export interface Mark {
  id: string
  userId: string
  testId: string
  fileUrl: string
  score?: number
  isVerified: boolean
  feedback?: string
  uploadedAt: string
  verifiedAt?: string
  test?: Test
  user?: User
}

export interface TopStudent {
  id: string
  userId: string
  testId: string
  rank: number
  score: number
  createdAt: string
  user?: User
  test?: Test
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  meta?: {
    totalItems: number
    totalPages: number
    currentPage: number
    itemsPerPage: number
  }
}
