import type { ROUTES } from '@/config/routes'

export type Routes = typeof ROUTES

export interface AppNavigation {
  goHome: () => void
  goPackages: () => void
  goRoleHome: () => void
}

export type UseAppNavigationData = AppNavigation & {
  routes: Routes
}
