import type { User, UserPermissions, UserRole } from '@/api/types'
import i18n from '@/i18n'

const USER_KEY = 'current_user'
export const ACCESS_TOKEN_KEY = 'app_access_token'
const PERMISSIONS_KEY = 'user_permissions'

export function storeLoginResponse(data: {
  access_token?: string
  user: { id: number; email: string; name: string; role?: UserRole; language?: string }
  permissions?: UserPermissions
}): void {
  const { access_token, user, permissions } = data
  const userData: User = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role || 'SUB_USER',
    language: user.language,
  }

  if (access_token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, access_token)
  }

  if (permissions) {
    localStorage.setItem(PERMISSIONS_KEY, JSON.stringify(permissions))
  }

  const language = user?.language ?? 'en'
  localStorage.setItem('language', language)
  void i18n.changeLanguage(language)
  localStorage.setItem(USER_KEY, JSON.stringify(userData))
}

export function clearAuthStorage(): void {
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(PERMISSIONS_KEY)
}

export function getCurrentUser(): User | null {
  const userStr = localStorage.getItem(USER_KEY)

  return userStr ? (JSON.parse(userStr) as User) : null
}

export function getToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function isTokenValid(): boolean {
  const token = getToken()

  if (!token) {
    return false
  }

  try {
    const payload = JSON.parse(atob(token.split('.')[1])) as { exp?: number }

    if (!payload.exp) {
      return false
    }

    return payload.exp * 1000 > Date.now()
  } catch {
    return false
  }
}

export function getPermissions(): UserPermissions | null {
  const permissionsStr = localStorage.getItem(PERMISSIONS_KEY)

  return permissionsStr ? (JSON.parse(permissionsStr) as UserPermissions) : null
}
