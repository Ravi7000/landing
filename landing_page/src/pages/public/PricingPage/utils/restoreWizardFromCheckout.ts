import type { CheckoutSessionDetails } from '@/api/services/checkout.types'

import type { SelectedAddonIds } from '../components/steps/StepAddons/StepAddons.types'
import type { ProductKey } from '../components/steps/StepCategory/StepCategory.types'
import type { ContactFormValues } from '../components/steps/StepContact/StepContact.types'

import { checkoutApiStepToWizardIndex } from './checkoutApiStepToWizardIndex'
import { readStoredCheckoutDetails } from './checkoutSessionStorage'
import { parseContactPhoneFromStorage } from './formatContactPhoneForAvailability'
import { readWizardDraft } from './pricingWizardStorage'
import type { InitialWizardStateFromStorage, PlanSnapshot } from './restoreWizardFromCheckout.types'

export type { InitialWizardStateFromStorage, PlanSnapshot, PricingWizardBootstrap } from './restoreWizardFromCheckout.types'
export { bootstrapPricingWizardFromStorage } from './bootstrapPricingWizardFromStorage'

const PRODUCT_KEYS: ProductKey[] = ['individual', 'familyExtended', 'familyBox']

const isProductKey = (value: string | null | undefined): value is ProductKey =>
  value !== null && value !== undefined && PRODUCT_KEYS.includes(value as ProductKey)

const isSubcategoryId = (value: string | null | undefined): value is string => value !== null && value !== undefined && value.trim().length > 8

const parsePlanSnapshot = (planSnapshot: unknown): PlanSnapshot | null => {
  if (planSnapshot === null || typeof planSnapshot !== 'object') {
    return null
  }

  return planSnapshot as PlanSnapshot
}

export const addonIdsToSelectedAddonIds = (addonIds: string[]): SelectedAddonIds =>
  addonIds.reduce<SelectedAddonIds>((acc, id) => {
    acc[id] = true

    return acc
  }, {})

const normalizeSelectedAddonIds = (addonIds: Record<string, boolean> | undefined): SelectedAddonIds => {
  if (addonIds === undefined) {
    return {}
  }

  return Object.keys(addonIds).reduce<SelectedAddonIds>((acc, id) => {
    if (addonIds[id] === true) {
      acc[id] = true
    }

    return acc
  }, {})
}

const resolveStoredSubcategoryId = (snapshot: PlanSnapshot | null, draft: ReturnType<typeof readWizardDraft>): string | null => {
  if (isSubcategoryId(snapshot?.category)) {
    return snapshot.category
  }

  if (isSubcategoryId(draft?.selectedSubcategoryId)) {
    return draft.selectedSubcategoryId
  }

  if (isSubcategoryId(draft?.selectedCategory)) {
    return draft.selectedCategory
  }

  return null
}

export const contactFromCheckoutDetails = (details: CheckoutSessionDetails | null): ContactFormValues | null => {
  if (details === null) {
    return null
  }

  const hasContact = details.email !== null || details.billingFullName !== null || details.billingAddress !== null || details.phone !== null

  if (!hasContact) {
    return null
  }

  const nameParts = (details.billingFullName ?? '').trim().split(/\s+/)
  const firstName = nameParts[0] ?? ''
  const lastName = nameParts.slice(1).join(' ')
  const { phoneCountryCode, phone } = parseContactPhoneFromStorage(details.phone)
  const snapshot = parsePlanSnapshot(details.planSnapshot)

  return {
    address: details.billingAddress ?? '',
    countryToSpecify: details.billingCountry?.toLowerCase() ?? '',
    dateOfBirth: '',
    email: details.email ?? '',
    firstName,
    lastName,
    phone,
    phoneCountryCode,
    preferredLanguage: snapshot?.language ?? 'en',
  }
}

/** Wizard step to open when user clicks View Order (not used on full page refresh). */
export const getResumeWizardStepFromStorage = (): number => {
  const details = readStoredCheckoutDetails()
  const draft = readWizardDraft()

  if (draft?.step !== undefined) {
    return draft.step
  }

  if (details !== null) {
    return checkoutApiStepToWizardIndex(details.currentStep)
  }

  return 0
}

export const buildInitialWizardStateFromStorage = (): InitialWizardStateFromStorage => {
  const details = readStoredCheckoutDetails()
  const draft = readWizardDraft()
  const snapshot = parsePlanSnapshot(details?.planSnapshot)

  const step = getResumeWizardStepFromStorage()

  const selectedAddonIds = details !== null ? addonIdsToSelectedAddonIds(details.addonIds) : normalizeSelectedAddonIds(draft?.selectedAddonIds)

  const selectedDurationId = details?.billingDuration ?? draft?.selectedDurationId ?? null

  const selectedProduct = isProductKey(snapshot?.userCategory)
    ? snapshot.userCategory
    : isProductKey(draft?.selectedProduct)
      ? draft.selectedProduct
      : null

  const selectedSubcategoryId = resolveStoredSubcategoryId(snapshot, draft)

  const contactDetails = contactFromCheckoutDetails(details) ?? draft?.contactDetails ?? null

  const billingType = draft?.billingType === 'recurring' ? 'recurring' : 'oneTime'

  return {
    billingType,
    contactDetails,
    selectedAddonIds,
    selectedDurationId,
    selectedPackageId: details?.packageId ?? draft?.selectedPackageId ?? null,
    selectedProduct,
    selectedSubcategoryId,
    step,
  }
}

export const getStoredPackageId = (): string | null => buildInitialWizardStateFromStorage().selectedPackageId

export const getPlanNameFromPlanSnapshot = (planSnapshot: unknown): string | null => {
  const snapshot = parsePlanSnapshot(planSnapshot)

  if (snapshot === null) {
    return null
  }

  const candidates = [snapshot.name, snapshot.packageName, snapshot.planName, snapshot.title]

  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim()
    }
  }

  return null
}

export const applyCheckoutSessionToWizardState = (
  session: CheckoutSessionDetails
): Pick<
  InitialWizardStateFromStorage,
  'contactDetails' | 'selectedAddonIds' | 'selectedDurationId' | 'selectedProduct' | 'selectedSubcategoryId' | 'step'
> => {
  const snapshot = parsePlanSnapshot(session.planSnapshot)

  return {
    contactDetails: contactFromCheckoutDetails(session),
    selectedAddonIds: addonIdsToSelectedAddonIds(session.addonIds),
    selectedDurationId: session.billingDuration,
    selectedProduct: isProductKey(snapshot?.userCategory) ? snapshot.userCategory : null,
    selectedSubcategoryId: isSubcategoryId(snapshot?.category) ? snapshot.category : null,
    step: checkoutApiStepToWizardIndex(session.currentStep),
  }
}
