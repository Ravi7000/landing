import { useMemo } from 'react'

import { getPackageAddons } from '@/api/services/catalog'
import { useAsyncData } from '@/hooks/useAsyncData'

import { mapCatalogAddonToAddon } from '../utils/mapCatalogAddon'

import type { UsePackageAddonsResult } from './usePackageAddons.types'

export const usePackageAddons = (packageId: string | null | undefined, enabled = true): UsePackageAddonsResult => {
  const isEnabled = enabled && packageId !== null && packageId !== undefined && packageId !== ''

  const { data: rawAddons, isLoading, error } = useAsyncData(() => getPackageAddons(packageId!), [packageId], { enabled: isEnabled })

  const addons = useMemo(() => (rawAddons ?? []).map(mapCatalogAddonToAddon), [rawAddons])

  return {
    addons,
    isLoading,
    error: error !== null ? 'Unable to load add-ons. Please try again.' : null,
  }
}
