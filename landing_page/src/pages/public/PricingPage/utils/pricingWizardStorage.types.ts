import type { ContactFormValues } from '../components/steps/StepContact/StepContact.types'

export interface WizardDraft {
  billingType: 'oneTime' | 'recurring'
  contactDetails: ContactFormValues | null
  selectedAddonIds: Record<string, boolean>
  /** @deprecated Use selectedSubcategoryId — kept for draft migration */
  selectedCategory?: string | null
  selectedDurationId: string | null
  selectedPackageId: string | null
  selectedProduct: string | null
  selectedSubcategoryId: string | null
  step: number
}
