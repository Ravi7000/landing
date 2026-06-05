import { api } from '@/api/config/axios'

import type { GetPackagesResponse, Package } from './packages.types'

export type { GetPackagesResponse, Package, PackageDuration, PackageFeature, PackageFeatureGroup, PackagePricing } from './packages.types'

export const getPackages = async (): Promise<Package[]> => {
  const response = await api.get<GetPackagesResponse>('/packages')

  return response.data.data.packages
}
