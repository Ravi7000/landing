import { createContext, useCallback, useMemo } from 'react'

import type { LoginCredentials } from '@/api'
import { useAuth, useAuthSync } from '@/hooks'
import { useLoginMutation, useAppDispatch } from '@/store'
import { forceLogout } from '@/store/authActions'

import type { AuthProviderData, AuthProviderProps } from './types'

const initialState: AuthProviderData = {
  login: () => {},
  logout: () => {},
}

const AuthContext = createContext<AuthProviderData>(initialState)

export const AuthProvider = ({ children }: AuthProviderProps): JSX.Element => {
  useAuth()
  const dispatch = useAppDispatch()
  const [loginMutation] = useLoginMutation()

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      await loginMutation(credentials).unwrap()
    },
    [loginMutation]
  )

  const logout = useCallback(() => {
    dispatch(forceLogout())
  }, [dispatch])

  useAuthSync()

  const value: AuthProviderData = useMemo(
    () => ({
      login,
      logout,
    }),
    [login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
