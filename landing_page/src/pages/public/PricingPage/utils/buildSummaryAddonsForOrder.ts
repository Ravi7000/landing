import type { OrderSummaryAddon } from '../components/shared/OrderSummary'
import type { Addon, SelectedAddonIds } from '../components/steps/StepAddons/StepAddons.types'

import { buildOrderSummaryAddon } from './buildOrderSummaryAddon'

/** Selected addons for order summary; keeps rows visible while add-on catalog is still loading. */
export const buildSummaryAddonsForOrder = (packageAddons: Addon[], selectedAddonIds: SelectedAddonIds): OrderSummaryAddon[] => {
  const selectedIds = Object.keys(selectedAddonIds).filter((id) => selectedAddonIds[id] === true)

  if (selectedIds.length === 0) {
    return []
  }

  return selectedIds.map((id) => {
    const addon = packageAddons.find((item) => item.id === id)

    if (addon !== undefined) {
      return buildOrderSummaryAddon(addon)
    }

    return {
      billingPeriodLabel: '',
      featureDescription: '',
      id,
      price: 0,
      title: 'Add-on',
    }
  })
}
