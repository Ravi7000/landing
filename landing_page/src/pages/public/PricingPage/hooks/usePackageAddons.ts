import { useEffect, useState } from 'react'

import { getPackageAddons } from '@/api/services/catalog'

import { mapCatalogAddonToAddon } from '../utils/mapCatalogAddon'

import type { UsePackageAddonsResult } from './usePackageAddons.types'

export const usePackageAddons = (packageId: string | null | undefined, enabled = true): UsePackageAddonsResult => {
  const [addons, setAddons] = useState<UsePackageAddonsResult['addons']>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || packageId === null || packageId === undefined || packageId === '') {
      setAddons([])
      setError(null)
      setIsLoading(false)

      return
    }

    let cancelled = false

    const load = async (): Promise<void> => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getPackageAddons(packageId)

        if (!cancelled) {
          setAddons(data.map(mapCatalogAddonToAddon))
        }
      } catch {
        if (!cancelled) {
          setAddons([])
          setError('Unable to load add-ons. Please try again.')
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
  }, [enabled, packageId])

  return { addons, isLoading, error }
}
