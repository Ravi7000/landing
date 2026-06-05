export interface CatalogDuration {
  id: string
  value: number
  unit: string
  description: string
  discount: number
}

export interface CatalogPricing {
  durationId: string
  duration: CatalogDuration
  price: number
  currency: string
}

export interface CatalogComponent {
  id: string
  name: string
  description: string
  amount: number | null
  unit: string | null
  serviceType: string
  period: string | null
}

export interface CatalogSubcategory {
  id: string
  name: string
  description: string
  iconUrl: string | null
  category: string
}

export interface CatalogPackage {
  id: string
  name: string
  description: string
  category: string
  subcategoryId?: string | null
  isMostPopular: boolean
  isFeatured: boolean
  sortOrder: number
  additionalPrice: number
  freezePeriod: unknown
  extensionDiscount: unknown
  pricing: CatalogPricing[]
  components: CatalogComponent[]
}

export interface CatalogAddon {
  id: string
  name: string
  description: string
  category: string
  billing: string
  pricing: CatalogPricing[]
}

export interface GetCatalogSubcategoriesResponse {
  success: boolean
  data: {
    subcategories: CatalogSubcategory[]
  }
}

export interface CatalogPackagesQuery {
  category: string
  subcategory?: string
}

export interface GetCatalogPackagesResponse {
  success: boolean
  data: {
    durations: CatalogDuration[]
    packages: CatalogPackage[]
    pagination?: {
      count: number
      hasMore: boolean
      limit: number
      offset: number
      total: number
    }
  }
}

export interface CatalogPackagesResult {
  durations: CatalogDuration[]
  packages: CatalogPackage[]
}

export interface GetPackageAddonsResponse {
  success: boolean
  data: {
    packageId: string
    addons: CatalogAddon[]
    applicableFreezeAddons: unknown[]
  }
}
