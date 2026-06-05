import type { CatalogDuration } from '@/api/services/catalog'
import type { Package } from '@/api/services/packages'

export const findCatalogDuration = (durations: CatalogDuration[], durationId: string | null): CatalogDuration | null => {
  if (durationId === null) {
    return null
  }

  return durations.find((item) => item.id === durationId) ?? null
}

export const findDurationInPackage = (pkg: Package | null, durationId: string | null): CatalogDuration | null => {
  if (pkg === null || durationId === null) {
    return null
  }

  const tier = pkg.pricing.find((item) => item.durationId === durationId)

  if (tier === undefined) {
    return null
  }

  return {
    description: tier.duration.description,
    discount: tier.duration.discount,
    id: tier.duration.id,
    unit: tier.duration.unit,
    value: tier.duration.value,
  }
}
