import { useEffect, useMemo, useState } from 'react'

/**
 * Custom hook to manage addons summary toggle state
 * Handles the common logic for showing/hiding all addons in summary
 * when there are multiple addons selected
 */
export const useAddonsSummaryToggle = <T extends { id: string | number }>(
  packageAddons: T[],
  selectedAddonIds: Record<string, boolean>
): {
  showAllAddonsInSummary: boolean
  setShowAllAddonsInSummary: React.Dispatch<React.SetStateAction<boolean>>
  selectedAddons: T[]
  canToggleAddonsSummary: boolean
} => {
  const [showAllAddonsInSummary, setShowAllAddonsInSummary] = useState(false)

  const selectedAddons = useMemo(() => packageAddons.filter((a) => selectedAddonIds[a.id] === true), [packageAddons, selectedAddonIds])

  const canToggleAddonsSummary = selectedAddons.length > 1

  useEffect(() => {
    if (!canToggleAddonsSummary) {
      setShowAllAddonsInSummary(false)
    }
  }, [canToggleAddonsSummary])

  return {
    showAllAddonsInSummary,
    setShowAllAddonsInSummary,
    selectedAddons,
    canToggleAddonsSummary,
  }
}
