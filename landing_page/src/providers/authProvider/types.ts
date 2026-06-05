import type { ReactElement } from 'react'

import type { LoginCredentials } from '@/api'

export interface AuthProviderProps {
  children: ReactElement
}

export interface AuthProviderData {
  login: (credentials: LoginCredentials) => void
  logout: () => void
}
