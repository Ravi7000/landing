import { getGaMeasurementId } from '@/config/analytics'
import { router } from '@/routes'

import { trackPageView } from './gtag'

const getPagePath = (): string => `${window.location.pathname}${window.location.search}`

const injectGtagScript = (measurementId: string): Promise<void> =>
  new Promise((resolve) => {
    if (typeof window.gtag === 'function') {
      resolve()

      return
    }

    window.dataLayer = window.dataLayer ?? []
    window.gtag = (...args: unknown[]) => {
      window.dataLayer.push(args)
    }
    window.gtag('js', new Date())

    const script = document.createElement('script')

    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    script.onload = () => resolve()
    script.onerror = () => resolve()
    document.head.appendChild(script)
  })

/** Loads gtag when VITE_GA_MEASUREMENT_ID is set; sends page views on load and router navigation. */
export const initGoogleAnalytics = (): void => {
  const measurementId = getGaMeasurementId()

  if (measurementId === undefined) {
    return
  }

  void injectGtagScript(measurementId).then(() => {
    if (typeof window.gtag !== 'function') {
      return
    }

    trackPageView(getPagePath())

    router.subscribe(() => {
      trackPageView(getPagePath())
    })
  })
}
