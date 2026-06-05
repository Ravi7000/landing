export type UserRole = 'ADMIN' | 'MAIN_USER' | 'SUB_USER' | 'AGENT' | 'EMPLOYEE' // TODO: get all roles

export interface User {
  id: number
  email: string
  name: string
  role: UserRole
  language?: string
}

export interface LoginResponse {
  user: User
  token: string
}

export interface LoginResult {
  user: User
  token: string
  permissions: UserPermissions | null
}

export interface SuccessResponse {
  success: boolean
  message?: string
}

export interface UserPermissions {
  avatar: boolean
  media: boolean
  documents: boolean
  chat: boolean
  messages: boolean
  diary: boolean
  timeCapsule: boolean
}

export interface AuthData {
  user: User | null
  token: string | null
  permissions: UserPermissions | null
  isAuthenticated: boolean
}

export interface LoginCredentials {
  identifier: string
  password: string
  rememberMe: boolean
}

/** API response shape for /auth/login */
export interface LoginApiResponse {
  success: boolean
  message?: string
  data?: {
    access_token: string
    user: User
    permissions?: UserPermissions // TODO: verify with BE if permissions are returned from /auth/login
  }
}

/** API response shape for POST /auth/refresh */
export interface RefreshTokenApiResponse {
  success: boolean
  message?: string
  data?: {
    access_token: string
  }
  error?: string
}
