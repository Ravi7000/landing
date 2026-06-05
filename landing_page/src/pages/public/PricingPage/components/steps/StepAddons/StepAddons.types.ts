import type { Package } from '@/api/services/packages'

import type { CheckoutSummaryPricing } from '../../../types/checkoutSummaryPricing'

export type AddonBillingType = 'oneTime' | 'monthly'

export interface Addon {
  id: string
  title: string
  subtitle: string
  billingType: AddonBillingType
  /** Raw `billing` from catalog API (for display guards). */
  apiBilling?: string
  /** From pricing duration, e.g. `Valid for 1 month Access`. */
  accessBadgeLabel?: string
  price: number
  priceLabelSuffix?: string
}

export type SelectedAddonIds = Record<string, true>

export interface StepAddonsProps {
  selectedPackage: Package | null
  packageAddons: Addon[]
  isLoadingAddons: boolean
  addonsError: string | null
  selectedAddonIds: SelectedAddonIds
  billingPeriodSub: string
  summaryPricing: CheckoutSummaryPricing
  onToggleAddon: (id: string) => void
  onContinue: () => void | Promise<void>
  isSubmittingCheckout?: boolean
}
