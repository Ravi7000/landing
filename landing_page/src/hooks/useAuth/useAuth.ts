import { useGetAuthQuery } from '@/store'

import type { UseAuthData } from './types'

export function useAuth(): UseAuthData {
  const { data, isUninitialized } = useGetAuthQuery()

  return {
    user: data?.user ?? null,
    permissions: data?.permissions ?? null,
    isAuthenticated: data?.isAuthenticated ?? false,
    isLoading: isUninitialized,
  }
}
