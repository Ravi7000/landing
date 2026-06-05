import { getHomeRouteByRole, ROUTES } from '@/config/routes'
import { useAuth } from '@/hooks/useAuth'

import type { UseAppNavigationData } from './types'

export const useAppNavigation = (): UseAppNavigationData => {
  const { user } = useAuth()

  const dashboardUrl = (import.meta.env.VITE_DASHBOARD_URL as string) || ''

  const goHome = (): void => {
    window.location.href = `${dashboardUrl}${ROUTES.home}`
  }

  const goPackages = (): void => {
    window.location.href = `${dashboardUrl}${ROUTES.packages}`
  }

  const goRoleHome = (): void => {
    const roleHomePath = user ? getHomeRouteByRole(user.role) : ROUTES.home
    window.location.href = `${dashboardUrl}${roleHomePath}`
  }

  return {
    goHome,
    goPackages,
    goRoleHome,
    routes: ROUTES,
  }
}
