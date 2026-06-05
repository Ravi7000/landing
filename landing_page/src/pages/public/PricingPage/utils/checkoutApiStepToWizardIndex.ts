const CHECKOUT_API_STEP_TO_WIZARD: Record<string, number> = {
  ADDONS: 2,
  BILLING_INFO: 3,
  CATEGORY: 0,
  CONTACT: 3,
  PACKAGE: 1,
  PAYMENT: 4,
}

/** Maps backend `currentStep` (string enum or 1-based number) to wizard index 0–4. */
export const checkoutApiStepToWizardIndex = (step: string | number | null | undefined): number => {
  if (step === null || step === undefined) {
    return 0
  }

  if (typeof step === 'number') {
    return Math.min(Math.max(step - 1, 0), 4)
  }

  return CHECKOUT_API_STEP_TO_WIZARD[step] ?? 0
}
