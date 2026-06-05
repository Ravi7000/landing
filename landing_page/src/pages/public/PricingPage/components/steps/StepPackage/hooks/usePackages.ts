import { useEffect, useState } from 'react'

import { getCatalogPackages } from '@/api/services/catalog'
import type { CatalogDuration } from '@/api/services/catalog'
import type { Package } from '@/api/services/packages'

import { mapCatalogPackageToPackage, sortCatalogPackages } from '../../../../utils/mapCatalogPackage'

import type { UsePackagesResult } from './usePackages.types'

export const usePackages = (): UsePackagesResult => {
  const [packages, setPackages] = useState<Package[]>([])
  const [durations, setDurations] = useState<CatalogDuration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const load = async (): Promise<void> => {
      setIsLoading(true)
      setError(null)

      try {
        const { durations: catalogDurations, packages: catalogPackages } = await getCatalogPackages()

        if (!cancelled) {
          setDurations(catalogDurations)
          setPackages(sortCatalogPackages(catalogPackages.map(mapCatalogPackageToPackage)))
        }
      } catch {
        if (!cancelled) {
          setPackages([])
          setDurations([])
          setError('Unable to load packages. Please try again.')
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
  }, [])

  return { durations, packages, isLoading, error }
}
