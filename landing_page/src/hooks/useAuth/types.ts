import type { User, UserPermissions } from '@/api/types'

export interface UseAuthData {
  user: User | null
  permissions: UserPermissions | null
  isAuthenticated: boolean
  isLoading: boolean
}
