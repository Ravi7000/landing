import type { UserRole } from '@/api/types'

const MAIN_PAGE_URL = import.meta.env.VITE_MAIN_PAGE_URL

export const ROUTES = {
  // external urls
  mainPage: MAIN_PAGE_URL,
  mainPagePricing: `${MAIN_PAGE_URL}/pricing`,
  mainPageForgotPassword: `${MAIN_PAGE_URL}/forgot-password`,
  // internal/external dashboard urls
  home: '/dashboard',
  packages: '/dashboard/packages',
  // landing page internal routes
  contact: '/contact',
  faq: '/faq',
  pricing: '/pricing',
}

export const getHomeRouteByRole = (role: UserRole): string => {
  if (role === 'ADMIN') {
    return ROUTES.packages
  }

  return ROUTES.home
}
