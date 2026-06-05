import type { CatalogAddon } from '@/api/services/catalog'

import { getAddonAccessBadgeLabel, normalizeCatalogAddonBilling } from '../components/steps/StepAddons/constants/addonDisplayDefaults'
import type { Addon } from '../components/steps/StepAddons/StepAddons.types'

export const mapCatalogAddonToAddon = (addon: CatalogAddon): Addon => {
  const pricing = addon.pricing[0]

  return {
    id: addon.id,
    title: addon.name,
    subtitle: addon.description,
    apiBilling: addon.billing,
    billingType: normalizeCatalogAddonBilling(addon.billing),
    accessBadgeLabel: getAddonAccessBadgeLabel(pricing?.duration),
    price: pricing?.price ?? 0,
  }
}
