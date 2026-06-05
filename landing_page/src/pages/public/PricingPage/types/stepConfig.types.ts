import type { ComponentType } from 'react'

import type { CatalogDuration, CatalogSubcategory } from '@/api/services/catalog'
import type { Package } from '@/api/services/packages'

import type { OrderSummaryAddon } from '../components/shared/OrderSummary'
import type { Addon, SelectedAddonIds } from '../components/steps/StepAddons/StepAddons.types'
import type { ProductKey } from '../components/steps/StepCategory/StepCategory.types'
import type { ContactFormValues } from '../components/steps/StepContact/StepContact.types'
import type { BillingType } from '../components/steps/StepPackage/StepPackage.types'
import type { PaymentMethodId } from '../components/steps/StepPayment/StepPayment.types'

import type { CheckoutSummaryPricing } from './checkoutSummaryPricing'
import type { PricingContinueExtras } from './pricingContinueExtras'

// Controlled alias for heterogeneous step component storage.
// Each concrete step component is cast to this type once at the STEP_CONFIGS definition
// site — the single place where the type boundary is crossed.
export type StepComponentType = ComponentType<Record<string, unknown>>

// Step configuration interface
export interface StepConfig {
  component: StepComponentType
  getProps: (context: PricingPageContext) => Record<string, unknown>
}

// Context object containing all state and handlers needed by steps
export interface PricingPageContext {
  // State
  currentStep: number
  selectedProduct: ProductKey | null
  selectedSubcategoryId: string | null
  selectedPackage: Package | null
  effectiveSelectedPackage: Package | null
  selectedAddonIds: SelectedAddonIds
  billingType: BillingType
  catalogDurations: CatalogDuration[]
  catalogPackages: Package[]
  selectedDurationId: string | null
  checkoutToken: string | null
  contactDetails: ContactFormValues | null
  packageAddons: Addon[]
  orderSummaryAddons: OrderSummaryAddon[]
  summaryPricing: CheckoutSummaryPricing
  billingPeriodSub: string
  mainPlanName: string

  // Loading states
  isLoadingSubcategories: boolean
  isLoadingCatalogPackages: boolean
  isCreatingCheckout: boolean
  isUpdatingCheckout: boolean
  isLoadingAddons: boolean

  // Errors
  subcategoriesError: string | null
  catalogPackagesError: string | null
  checkoutError: string | null
  checkoutPatchError: string | null
  addonsError: string | null

  // Data
  subcategories: CatalogSubcategory[]

  // Handlers
  handleContinue: (extras?: PricingContinueExtras) => Promise<void>
  handleSelectProduct: (productKey: ProductKey) => void
  handleSelectSubcategory: (subcategoryId: string) => void
  handleSelectPackage: (pkg: Package | null) => Promise<void>
  handleBillingTypeChange: (value: BillingType) => void
  handleDurationChange: (durationId: string) => void
  handleToggleAddon: (id: string) => void
  handlePay: (extras: { paymentEmail: string; paymentMethod: PaymentMethodId }) => Promise<void>
  saveWizardDraft: (step: number, contactOverride?: ContactFormValues | null, addonIdsOverride?: SelectedAddonIds) => void
  setCurrentStep: (step: number) => void
}
