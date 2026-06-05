import { getCheckoutSession } from '@/api/services/checkout'
import { useAsyncData } from '@/hooks/useAsyncData'

import { parseCheckoutAmount } from '../utils/parseCheckoutAmount'

import type { UseCheckoutSessionResult } from './useCheckoutSession.types'

export const useCheckoutSession = (token: string | null, refreshKey: string): UseCheckoutSessionResult => {
  const {
    data: session,
    isLoading,
    error,
    refetch,
  } = useAsyncData(() => getCheckoutSession(token!), [token, refreshKey], { enabled: token !== null })

  return {
    session: session ?? null,
    totalAmount: parseCheckoutAmount(session?.totalAmount),
    currency: session?.currency ?? null,
    isLoading,
    error: error !== null ? 'checkout_fetch_failed' : null,
    refetch,
  }
}
