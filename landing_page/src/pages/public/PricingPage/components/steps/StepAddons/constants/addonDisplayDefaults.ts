import type { AddonBillingType } from '../StepAddons.types'

import type { AddonDurationLike } from './addonDisplayDefaults.types'

export const ADDON_ONE_TIME_PAYMENT_LABEL = 'One-time Payment'

export const ADDON_MONTHLY_SUBSCRIPTION_LABEL = 'Monthly Subscription'

/** e.g. pricing[0].duration → `Valid for 1 month Access` / `Valid for 1 year Access` */
export const getAddonAccessBadgeLabel = (duration: AddonDurationLike | undefined): string | undefined => {
  if (duration === undefined) {
    return undefined
  }

  const unit = duration.unit.toLowerCase()
  const description = duration.description.toLowerCase()
  const count = duration.value > 0 ? duration.value : 1

  if (unit.includes('year') || description.includes('year')) {
    const period = count === 1 ? 'year' : 'years'

    return `Valid for ${count} ${period} Access`
  }

  if (unit.includes('month') || description.includes('month')) {
    const period = count === 1 ? 'month' : 'months'

    return `Valid for ${count} ${period} Access`
  }

  return undefined
}

/** Matches API values like `one-time`, `one_time`, `one time`, `oneTime`. */
export const isOneTimeAddonBilling = (billing: string | null | undefined): boolean => {
  if (billing === null || billing === undefined || billing.trim() === '') {
    return false
  }

  const compact = billing
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '')

  return compact === 'onetime'
}

export const normalizeCatalogAddonBilling = (billing: string): AddonBillingType => {
  if (isOneTimeAddonBilling(billing)) {
    return 'oneTime'
  }

  const compact = billing
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '')

  if (compact === 'monthly') {
    return 'monthly'
  }

  return 'monthly'
}

export const getOrderSummaryBillingLabel = (billingType: AddonBillingType, apiBilling?: string): string | undefined => {
  if (billingType === 'oneTime' || isOneTimeAddonBilling(apiBilling)) {
    return ADDON_ONE_TIME_PAYMENT_LABEL
  }

  if (billingType === 'monthly') {
    return ADDON_MONTHLY_SUBSCRIPTION_LABEL
  }

  return undefined
}
