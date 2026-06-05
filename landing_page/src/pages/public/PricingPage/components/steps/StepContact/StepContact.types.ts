import type { Package } from '@/api/services/packages'

import type { CheckoutSummaryPricing } from '../../../types/checkoutSummaryPricing'
import type { OrderSummaryAddon } from '../../shared/OrderSummary'

export interface StepContactProps {
  selectedPackage: Package | null
  summaryAddons: OrderSummaryAddon[]
  mainPlanName: string
  billingPeriodSub: string
  summaryPricing: CheckoutSummaryPricing
  initialContactDetails?: ContactFormValues | null
  isSubmittingCheckout?: boolean
  onContinue: (contact: ContactFormValues) => void | Promise<void>
}

export interface ContactFormValues {
  firstName: string
  lastName: string
  email: string
  dateOfBirth: string
  phoneCountryCode: string
  phone: string
  preferredLanguage: string
  countryToSpecify: string
  address: string
  message?: string
}
