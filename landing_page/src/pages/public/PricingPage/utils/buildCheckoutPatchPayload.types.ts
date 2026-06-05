import type { CatalogDuration } from '@/api/services/catalog'
import type { Package } from '@/api/services/packages'

import type { SelectedAddonIds } from '../components/steps/StepAddons/StepAddons.types'
import type { ProductKey } from '../components/steps/StepCategory/StepCategory.types'
import type { ContactFormValues } from '../components/steps/StepContact/StepContact.types'
import type { PaymentMethodId } from '../components/steps/StepPayment/StepPayment.types'

export interface BuildCheckoutPatchPayloadInput {
  /** Wizard step index (0–4), mapped to API step enum before send */
  wizardStepIndex: number
  selectedProduct: ProductKey | null
  /** Catalog subcategory UUID from GET /catalog/subcategories */
  selectedSubcategoryId: string | null
  selectedPackage: Package | null
  selectedAddonIds: SelectedAddonIds
  selectedDuration: CatalogDuration | null
  preferredLanguage: string
  currency: string
  contact?: ContactFormValues
  paymentMethod?: PaymentMethodId
  paymentEmail?: string
}
