import type { CatalogPackage } from '@/api/services/catalog'
import type { Package, PackageFeature, PackageFeatureGroup, PackagePricing } from '@/api/services/packages'

import { getPackageMeta } from '../components/steps/StepPackage/constants/packageMetadata'

const mapDuration = (duration: CatalogPackage['pricing'][0]['duration']): PackagePricing['duration'] => ({
  id: duration.id,
  value: duration.value,
  unit: duration.unit,
  description: duration.description,
  status: 'active',
  discount: duration.discount,
})

export const mapCatalogPackageToPackage = (pkg: CatalogPackage): Package => {
  const featureGroups: Record<string, PackageFeatureGroup> = {}

  const features: PackageFeature[] = pkg.components.map((component) => {
    const key = component.serviceType || component.id
    featureGroups[key] = { name: component.name, included: true }

    return {
      id: component.id,
      name: component.name,
      description: component.description,
      serviceType: component.serviceType,
      amount: component.amount,
      unit: component.unit,
      period: component.period,
    }
  })

  const pricing: PackagePricing[] = pkg.pricing.map((item, index) => ({
    id: `${pkg.id}-${item.durationId}-${index}`,
    packageId: pkg.id,
    durationId: item.durationId,
    price: String(item.price),
    currency: item.currency,
    isActive: true,
    duration: mapDuration(item.duration),
  }))

  return {
    id: pkg.id,
    name: pkg.name,
    description: pkg.description,
    isActive: true,
    category: pkg.category,
    isMostPopular: pkg.isMostPopular,
    isFeatured: pkg.isFeatured,
    additionalPrice: pkg.additionalPrice,
    status: 'active',
    sortOrder: pkg.sortOrder,
    pricing,
    features,
    featureGroups: Object.keys(featureGroups).length > 0 ? featureGroups : null,
    addons: [],
  }
}

export const sortCatalogPackages = (packages: Package[]): Package[] =>
  [...packages].sort((a, b) => {
    const orderDiff = getPackageMeta(a.name).sortOrder - getPackageMeta(b.name).sortOrder

    if (orderDiff !== 0) {
      return orderDiff
    }

    return a.sortOrder - b.sortOrder
  })
