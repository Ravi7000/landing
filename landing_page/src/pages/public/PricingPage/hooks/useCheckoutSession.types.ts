import type { CheckoutSessionDetails } from '@/api/services/checkout.types'

export interface UseCheckoutSessionResult {
  session: CheckoutSessionDetails | null
  totalAmount: number | null
  currency: string | null
  isLoading: boolean
  error: string | null
  refetch: () => void
}
