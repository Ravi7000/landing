import { readStoredCheckoutDetails, readStoredCheckoutSession } from './checkoutSessionStorage'
import { parseCheckoutAmount } from './parseCheckoutAmount'
import { getStoredPackageId } from './restoreWizardFromCheckout'
import type { InitialWizardStateFromStorage, PricingWizardBootstrap } from './restoreWizardFromCheckout.types'

const FRESH_PAGE_STATE: InitialWizardStateFromStorage = {
  billingType: 'oneTime',
  contactDetails: null,
  selectedAddonIds: {},
  selectedDurationId: null,
  selectedPackageId: null,
  selectedProduct: null,
  selectedSubcategoryId: null,
  step: 0,
}

/** Page refresh: always step 0 UI; cart/checkout stay in sessionStorage for View Order. */
export const bootstrapPricingWizardFromStorage = (): PricingWizardBootstrap => {
  const packageId = getStoredPackageId()
  const session = readStoredCheckoutSession()
  const details = readStoredCheckoutDetails()

  return {
    checkoutApiCurrency: details?.currency ?? null,
    checkoutApiTotal: parseCheckoutAmount(details?.totalAmount),
    checkoutToken: session?.token ?? null,
    hasStoredOrder: packageId !== null,
    pendingPackageId: packageId,
    state: FRESH_PAGE_STATE,
  }
}
