import { useMemo } from 'react'

import type { UseDataStatusParams, UseDataStatusReturn } from './useDataStatus.types'

/**
 * Helper hook to determine the current status based on loading, error, and data states
 * Used in conjunction with StatusDisplay component
 */
export const useDataStatus = ({ isLoading, error, data, hasData: customHasData }: UseDataStatusParams): UseDataStatusReturn => {
  const hasData = useMemo(() => {
    if (customHasData !== undefined) {
      return customHasData
    }

    if (Array.isArray(data)) {
      return data.length > 0
    }

    return !!data
  }, [data, customHasData])

  const status = useMemo(() => {
    if (isLoading) {
      return 'loading'
    }

    if (error) {
      return 'error'
    }

    if (!hasData) {
      return 'empty'
    }

    return 'success'
  }, [isLoading, error, hasData])

  const shouldShowContent = useMemo(() => {
    return status === 'success'
  }, [status])

  return {
    status,
    hasData,
    shouldShowContent,
  }
}
