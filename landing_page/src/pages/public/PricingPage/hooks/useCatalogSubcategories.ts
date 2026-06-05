import { getCatalogSubcategories } from '@/api/services/catalog'
import { useAsyncData } from '@/hooks/useAsyncData'

import type { UseCatalogSubcategoriesResult } from './useCatalogSubcategories.types'

export const useCatalogSubcategories = (catalogCategory: string | null): UseCatalogSubcategoriesResult => {
  const { data, isLoading, error } = useAsyncData(() => getCatalogSubcategories(catalogCategory!), [catalogCategory], {
    enabled: catalogCategory !== null,
  })

  return {
    subcategories: data ?? [],
    isLoading,
    error,
  }
}
