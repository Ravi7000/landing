import { api } from '@/api/config/axios'

import type {
  CatalogAddon,
  CatalogPackagesQuery,
  CatalogPackagesResult,
  CatalogSubcategory,
  GetCatalogPackagesResponse,
  GetCatalogSubcategoriesResponse,
  GetPackageAddonsResponse,
} from './catalog.types'

export type {
  CatalogAddon,
  CatalogPackage,
  CatalogComponent,
  CatalogDuration,
  CatalogPackagesQuery,
  CatalogPackagesResult,
  CatalogPricing,
  CatalogSubcategory,
} from './catalog.types'

export const getCatalogSubcategories = async (category: string): Promise<CatalogSubcategory[]> => {
  const response = await api.get<GetCatalogSubcategoriesResponse>('/catalog/subcategories', {
    params: { category },
  })

  return response.data.data.subcategories ?? []
}

export const getCatalogPackages = async (query?: CatalogPackagesQuery): Promise<CatalogPackagesResult> => {
  const response = await api.get<GetCatalogPackagesResponse>('/catalog/packages', {
    params: query,
  })

  const packages = response.data.data.packages ?? []
  const subcategoryId = query?.subcategory

  return {
    durations: response.data.data.durations ?? [],
    packages: subcategoryId !== undefined && subcategoryId !== '' ? packages.filter((pkg) => pkg.subcategoryId === subcategoryId) : packages,
  }
}

export const getPackageAddons = async (packageId: string): Promise<CatalogAddon[]> => {
  const response = await api.get<GetPackageAddonsResponse>(`/catalog/packages/${packageId}/addons`)

  return response.data.data.addons
}
