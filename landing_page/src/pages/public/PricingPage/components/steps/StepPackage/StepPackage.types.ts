import type { CatalogDuration } from '@/api/services/catalog'
import type { Package } from '@/api/services/packages'

import type { CheckoutSummaryPricing } from '../../../types/checkoutSummaryPricing'

export interface StepPackageProps {
  billingType: BillingType
  catalogDurations: CatalogDuration[]
  checkoutError?: string | null
  checkoutToken?: string | null
  isCreatingCheckout?: boolean
  isLoadingPackages?: boolean
  isSubmittingCheckout?: boolean
  packages: Package[]
  packagesError?: string | null
  onBillingTypeChange: (value: BillingType) => void
  onContinue: () => void | Promise<void>
  onDurationChange: (durationId: string) => void
  onSelectPackage?: (pkg: Package | null) => void | Promise<void>
  billingPeriodSub: string
  selectedDurationId: string | null
  selectedPackage?: Package | null
  summaryPricing: CheckoutSummaryPricing
}

export type BillingType = 'oneTime' | 'recurring'
