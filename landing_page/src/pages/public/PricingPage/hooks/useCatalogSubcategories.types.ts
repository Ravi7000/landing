import type { CatalogSubcategory } from '@/api/services/catalog'

export interface UseCatalogSubcategoriesResult {
  error: string | null
  isLoading: boolean
  subcategories: CatalogSubcategory[]
}
