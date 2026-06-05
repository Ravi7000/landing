import { getGaMeasurementId } from '@/config/analytics'

export const trackPageView = (pagePath: string): void => {
  const measurementId = getGaMeasurementId()

  if (measurementId === undefined || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return
  }

  window.gtag('config', measurementId, { page_path: pagePath })
}
