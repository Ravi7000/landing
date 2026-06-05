import type { CatalogDuration } from '@/api/services/catalog'

import type { BillingType } from '../components/steps/StepPackage/StepPackage.types'

/** Order summary label from billing toggle + catalog duration. */
export const formatPlanBillingPeriodLabel = (billingType: BillingType, duration: CatalogDuration | null): string => {
  if (duration === null) {
    return ''
  }

  if (billingType === 'recurring') {
    return `Monthly (${duration.description})`
  }

  return `One-time (${duration.description})`
}
