import type { CheckoutSessionDetails } from '@/api/services/checkout.types'

import type { StoredCheckoutSession } from './checkoutSessionStorage.types'

export type { StoredCheckoutSession } from './checkoutSessionStorage.types'

const CHECKOUT_TOKEN_KEY = 'pricing_checkout_token'
const CHECKOUT_SESSION_ID_KEY = 'pricing_checkout_session_id'
const CHECKOUT_PACKAGE_ID_KEY = 'pricing_checkout_package_id'
const CHECKOUT_EXPIRES_AT_KEY = 'pricing_checkout_expires_at'
const CHECKOUT_DETAILS_KEY = 'pricing_checkout_details'

export const readStoredCheckoutSession = (): StoredCheckoutSession | null => {
  const token = sessionStorage.getItem(CHECKOUT_TOKEN_KEY)
  const packageId = sessionStorage.getItem(CHECKOUT_PACKAGE_ID_KEY)
  const id = sessionStorage.getItem(CHECKOUT_SESSION_ID_KEY)
  const expiresAt = sessionStorage.getItem(CHECKOUT_EXPIRES_AT_KEY)

  if (token === null || packageId === null || id === null || expiresAt === null) {
    return null
  }

  return { id, token, packageId, expiresAt }
}

export const persistCheckoutSession = (session: StoredCheckoutSession): void => {
  sessionStorage.setItem(CHECKOUT_TOKEN_KEY, session.token)
  sessionStorage.setItem(CHECKOUT_SESSION_ID_KEY, session.id)
  sessionStorage.setItem(CHECKOUT_PACKAGE_ID_KEY, session.packageId)
  sessionStorage.setItem(CHECKOUT_EXPIRES_AT_KEY, session.expiresAt)
}

export const persistCheckoutDetails = (details: CheckoutSessionDetails): void => {
  sessionStorage.setItem(CHECKOUT_DETAILS_KEY, JSON.stringify(details))
}

export const readStoredCheckoutDetails = (): CheckoutSessionDetails | null => {
  const raw = sessionStorage.getItem(CHECKOUT_DETAILS_KEY)

  if (raw === null) {
    return null
  }

  try {
    return JSON.parse(raw) as CheckoutSessionDetails
  } catch {
    return null
  }
}

export const clearStoredCheckoutSession = (): void => {
  sessionStorage.removeItem(CHECKOUT_TOKEN_KEY)
  sessionStorage.removeItem(CHECKOUT_SESSION_ID_KEY)
  sessionStorage.removeItem(CHECKOUT_PACKAGE_ID_KEY)
  sessionStorage.removeItem(CHECKOUT_EXPIRES_AT_KEY)
  sessionStorage.removeItem(CHECKOUT_DETAILS_KEY)
}
