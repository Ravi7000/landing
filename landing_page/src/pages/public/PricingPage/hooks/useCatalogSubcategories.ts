import { useEffect, useState } from 'react'

import { getCatalogSubcategories } from '@/api/services/catalog'
import type { CatalogSubcategory } from '@/api/services/catalog'

import type { UseCatalogSubcategoriesResult } from './useCatalogSubcategories.types'

export const useCatalogSubcategories = (catalogCategory: string | null): UseCatalogSubcategoriesResult => {
  const [subcategories, setSubcategories] = useState<CatalogSubcategory[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (catalogCategory === null) {
      setSubcategories([])
      setError(null)
      setIsLoading(false)

      return
    }

    let cancelled = false

    const load = async (): Promise<void> => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getCatalogSubcategories(catalogCategory)

        if (!cancelled) {
          setSubcategories(data)
        }
      } catch {
        if (!cancelled) {
          setSubcategories([])
          setError('Unable to load subcategories. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [catalogCategory])

  return { error, isLoading, subcategories }
}
