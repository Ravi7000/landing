import type { OrderSummaryAddon } from '../components/shared/OrderSummary'
import { getOrderSummaryBillingLabel } from '../components/steps/StepAddons/constants/addonDisplayDefaults'

export const buildOrderSummaryAddon = (addon: {
  id: string
  title: string
  subtitle: string
  billingType: 'oneTime' | 'monthly'
  apiBilling?: string
  price: number
}): OrderSummaryAddon => ({
  id: addon.id,
  title: addon.title,
  price: addon.price,
  featureDescription: addon.subtitle,
  billingPeriodLabel: getOrderSummaryBillingLabel(addon.billingType, addon.apiBilling),
})
