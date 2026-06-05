/** Backend PATCH expects `currentStep` as a number (1-based wizard position). */
export const wizardIndexToCheckoutApiStep = (wizardIndex: number): number => Math.min(Math.max(wizardIndex, 0), 4) + 1
