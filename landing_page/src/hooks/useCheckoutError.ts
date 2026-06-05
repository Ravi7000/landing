import { useCallback, useState } from 'react'

import type { UseCheckoutErrorReturn } from './useCheckoutError.types'

/**
 * Centralized hook for managing checkout-related error states
 * Eliminates the duplicated error state management patterns in PricingPage
 */
export const useCheckoutError = (initialState?: { checkoutError?: string | null; checkoutPatchError?: string | null }): UseCheckoutErrorReturn => {
  const [checkoutError, setCheckoutError] = useState<string | null>(initialState?.checkoutError ?? null)
  const [checkoutPatchError, setCheckoutPatchError] = useState<string | null>(initialState?.checkoutPatchError ?? null)

  const clearAllErrors = useCallback(() => {
    setCheckoutError(null)
    setCheckoutPatchError(null)
  }, [])

  const clearCheckoutError = useCallback(() => {
    setCheckoutError(null)
  }, [])

  const clearCheckoutPatchError = useCallback(() => {
    setCheckoutPatchError(null)
  }, [])

  const resetErrors = useCallback(() => {
    setCheckoutError(null)
    setCheckoutPatchError(null)
  }, [])

  return {
    checkoutError,
    checkoutPatchError,
    isCheckoutError: !!checkoutError || !!checkoutPatchError,
    setCheckoutError,
    setCheckoutPatchError,
    clearAllErrors,
    clearCheckoutError,
    clearCheckoutPatchError,
    resetErrors,
  }
}
