import type { Package } from '@/api/services/packages'

import type { CheckoutSummaryPricing } from '../../../types/checkoutSummaryPricing'
import type { OrderSummaryAddon } from '../../shared/OrderSummary'

export type PaymentMethodId = 'ach' | 'manual' | 'blik'

export interface StepPaymentProps {
  selectedPackage: Package | null
  summaryAddons: OrderSummaryAddon[]
  mainPlanName: string
  billingPeriodSub: string
  summaryPricing: CheckoutSummaryPricing
  isSubmittingCheckout?: boolean
  onEditPlan: () => void
  onEditAddons: () => void
  onPay: (extras: { paymentEmail: string; paymentMethod: PaymentMethodId }) => void | Promise<void>
}
