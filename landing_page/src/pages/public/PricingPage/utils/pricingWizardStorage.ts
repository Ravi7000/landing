import type { WizardDraft } from './pricingWizardStorage.types'

export type { WizardDraft } from './pricingWizardStorage.types'

const WIZARD_DRAFT_KEY = 'pricing_wizard_draft'

export const persistWizardDraft = (draft: WizardDraft): void => {
  sessionStorage.setItem(WIZARD_DRAFT_KEY, JSON.stringify(draft))
}

export const readWizardDraft = (): WizardDraft | null => {
  const raw = sessionStorage.getItem(WIZARD_DRAFT_KEY)

  if (raw === null) {
    return null
  }

  try {
    return JSON.parse(raw) as WizardDraft
  } catch {
    return null
  }
}

export const clearWizardDraft = (): void => {
  sessionStorage.removeItem(WIZARD_DRAFT_KEY)
}
