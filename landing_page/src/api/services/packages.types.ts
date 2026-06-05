export interface PackageDuration {
  id: string
  value: number
  unit: string
  description: string
  status: string
  discount: number
}

export interface PackagePricing {
  id: string
  packageId: string
  durationId: string
  price: string
  currency: string
  isActive: boolean
  duration: PackageDuration
}

export interface PackageFeature {
  id: string
  name: string
  description: string
  serviceType: string
  amount: number | null
  unit: string | null
  period: string | null
}

export interface PackageFeatureGroup {
  name: string
  included: boolean
}

export interface Package {
  id: string
  name: string
  description: string
  isActive: boolean
  category: string
  isMostPopular: boolean
  isFeatured: boolean
  additionalPrice: number
  status: string
  sortOrder: number
  pricing: PackagePricing[]
  features: PackageFeature[]
  featureGroups: Record<string, PackageFeatureGroup> | null
  addons: string[]
}

export interface GetPackagesResponse {
  success: boolean
  message: string
  data: {
    packages: Package[]
    pagination: {
      page: number
      limit: number
      total: number
      pages: number
    }
  }
}
