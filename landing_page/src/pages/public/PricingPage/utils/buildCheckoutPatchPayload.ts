import type { UpdateCheckoutRequest } from '@/api/services/checkout.types'

import type { PaymentMethodId } from '../components/steps/StepPayment/StepPayment.types'

import type { BuildCheckoutPatchPayloadInput } from './buildCheckoutPatchPayload.types'
import { formatContactPhoneForAvailability } from './formatContactPhoneForAvailability'
import { wizardIndexToCheckoutApiStep } from './wizardIndexToCheckoutApiStep'

const PAYMENT_METHOD_TO_API: Record<PaymentMethodId, string> = {
  ach: 'ach',
  blik: 'blik',
  manual: 'manual_transfer',
}

export const buildCheckoutPatchPayload = (input: BuildCheckoutPatchPayloadInput): UpdateCheckoutRequest => {
  const {
    wizardStepIndex,
    selectedProduct,
    selectedSubcategoryId,
    selectedPackage,
    selectedAddonIds,
    selectedDuration,
    preferredLanguage,
    currency,
    contact,
    paymentMethod,
    paymentEmail,
  } = input

  const selectedAddons = Object.keys(selectedAddonIds).filter((id) => selectedAddonIds[id] === true)

  const payload: UpdateCheckoutRequest = {
    currency,
    currentStep: wizardIndexToCheckoutApiStep(wizardStepIndex),
    preferredLanguage,
  }

  if (selectedSubcategoryId !== null) {
    payload.selectedCategory = selectedSubcategoryId
  }

  if (selectedProduct !== null) {
    payload.selectedUserCategory = selectedProduct
  }

  if (selectedPackage !== null) {
    payload.selectedPackageId = selectedPackage.id
  }

  if (selectedDuration !== null) {
    payload.selectedDurationId = selectedDuration.id
    payload.selectedBillingPeriod = selectedDuration.id
    payload.selectedYears = Math.round(selectedDuration.value)
  }

  if (selectedPackage !== null) {
    payload.selectedAddons = selectedAddons
  }

  if (contact !== undefined) {
    payload.email = contact.email
    payload.firstName = contact.firstName
    payload.lastName = contact.lastName

    if (contact.address !== undefined && contact.address.trim() !== '') {
      payload.address = contact.address.trim()
    }

    if (contact.preferredLanguage.trim() !== '') {
      payload.preferredLanguage = contact.preferredLanguage.trim()
    }

    if (contact.countryToSpecify !== undefined && contact.countryToSpecify.trim() !== '') {
      payload.countryToSpecify = contact.countryToSpecify.trim().toUpperCase()
    }

    const phoneNumber = formatContactPhoneForAvailability(contact.phoneCountryCode, contact.phone)

    if (phoneNumber !== '') {
      payload.phoneNumber = phoneNumber
    }
  }

  if (paymentEmail !== undefined && paymentEmail.trim() !== '') {
    payload.email = paymentEmail.trim()
  }

  if (paymentMethod !== undefined) {
    payload.paymentMethod = PAYMENT_METHOD_TO_API[paymentMethod]
  }

  return payload
}
