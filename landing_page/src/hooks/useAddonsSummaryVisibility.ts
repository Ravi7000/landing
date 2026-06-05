import { useEffect, useState } from 'react'

/**
 * Custom hook to manage addons summary visibility toggle
 * Handles the common logic for showing/hiding all addons in summary
 * when there are multiple addons
 */
export const useAddonsSummaryVisibility = (
  addonsCount: number
): {
  showAllAddonsInSummary: boolean
  setShowAllAddonsInSummary: React.Dispatch<React.SetStateAction<boolean>>
  canToggleAddonsSummary: boolean
} => {
  const [showAllAddonsInSummary, setShowAllAddonsInSummary] = useState(false)

  const canToggleAddonsSummary = addonsCount > 1

  useEffect(() => {
    if (!canToggleAddonsSummary) {
      setShowAllAddonsInSummary(false)
    }
  }, [canToggleAddonsSummary])

  return {
    showAllAddonsInSummary,
    setShowAllAddonsInSummary,
    canToggleAddonsSummary,
  }
}
