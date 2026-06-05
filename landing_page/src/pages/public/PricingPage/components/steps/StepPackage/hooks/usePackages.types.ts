import type { CatalogDuration } from '@/api/services/catalog'
import type { Package } from '@/api/services/packages'

export interface UsePackagesResult {
  durations: CatalogDuration[]
  packages: Package[]
  isLoading: boolean
  error: string | null
}
