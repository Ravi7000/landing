import type { Package } from '@/api/services/packages'

import type { SelectedAddonIds } from '../components/steps/StepAddons/StepAddons.types'
import type { ProductKey } from '../components/steps/StepCategory/StepCategory.types'

import type { PricingContinueExtras } from './pricingContinueExtras'

export interface SyncCheckoutOptions {
  addonIdsOverride?: SelectedAddonIds
  subcategoryOverride?: string
  durationIdOverride?: string
  extras?: PricingContinueExtras
  packageOverride?: Package | null
  productOverride?: ProductKey
  wizardStepIndex?: number
}
