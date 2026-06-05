import { useCallback, useEffect, useState } from 'react'

import { getCheckoutSession } from '@/api/services/checkout'
import type { CheckoutSessionDetails } from '@/api/services/checkout.types'

import { parseCheckoutAmount } from '../utils/parseCheckoutAmount'

import type { UseCheckoutSessionResult } from './useCheckoutSession.types'

export const useCheckoutSession = (token: string | null, refreshKey: string): UseCheckoutSessionResult => {
  const [session, setSession] = useState<CheckoutSessionDetails | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fetchNonce, setFetchNonce] = useState(0)

  const refetch = useCallback((): void => {
    setFetchNonce((value) => value + 1)
  }, [])

  useEffect(() => {
    if (token === null) {
      setSession(null)
      setError(null)
      setIsLoading(false)

      return
    }

    let cancelled = false

    const load = async (): Promise<void> => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getCheckoutSession(token)

        if (!cancelled) {
          setSession(data)
        }
      } catch {
        if (!cancelled) {
          setSession(null)
          setError('checkout_fetch_failed')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [token, refreshKey, fetchNonce])

  const totalAmount = parseCheckoutAmount(session?.totalAmount)

  return {
    session,
    totalAmount,
    currency: session?.currency ?? null,
    isLoading,
    error,
    refetch,
  }
}
