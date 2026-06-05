import type { SelectedAddonIds } from '../components/steps/StepAddons/StepAddons.types'
import type { ProductKey } from '../components/steps/StepCategory/StepCategory.types'
import type { ContactFormValues } from '../components/steps/StepContact/StepContact.types'

export interface PlanSnapshot {
  category?: string
  language?: string
  name?: string
  packageName?: string
  planName?: string
  title?: string
  userCategory?: string
}

export interface InitialWizardStateFromStorage {
  billingType: 'oneTime' | 'recurring'
  contactDetails: ContactFormValues | null
  selectedAddonIds: SelectedAddonIds
  selectedDurationId: string | null
  selectedPackageId: string | null
  selectedProduct: ProductKey | null
  selectedSubcategoryId: string | null
  step: number
}

export interface PricingWizardBootstrap {
  checkoutApiCurrency: string | null
  checkoutApiTotal: number | null
  checkoutToken: string | null
  hasStoredOrder: boolean
  pendingPackageId: string | null
  state: InitialWizardStateFromStorage
}
