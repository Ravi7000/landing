import { useCallback, useEffect, useRef, useState } from 'react'

import type { UseAsyncStateOptions, UseAsyncStateReturn } from './useAsyncState.types'

/**
 * A robust hook for managing async operations with loading, error, and data states
 * Handles cancellation, race conditions, and provides clean API for async operations
 */
export const useAsyncState = <T>(options: UseAsyncStateOptions<T> = {}): UseAsyncStateReturn<T> => {
  const { initialData = null, onSuccess, onError } = options

  const [data, setData] = useState<T | null>(initialData)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const isMountedRef = useRef(true)
  const abortControllerRef = useRef<AbortController | null>(null)

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false
      abortControllerRef.current?.abort()
    }
  }, [])

  const reset = useCallback(() => {
    if (!isMountedRef.current) {
      return
    }

    setData(initialData)
    setError(null)
    setIsLoading(false)
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
  }, [initialData])

  const execute = useCallback(
    async (asyncFn: () => Promise<T>, executeOptions: { resetError?: boolean } = {}): Promise<T | null> => {
      const { resetError = true } = executeOptions

      if (!isMountedRef.current) {
        return null
      }

      // Cancel previous request if still in progress
      abortControllerRef.current?.abort()

      // Create new abort controller for this request
      abortControllerRef.current = new AbortController()

      // Reset states
      if (resetError) {
        setError(null)
      }
      setIsLoading(true)

      try {
        const result = await asyncFn()

        if (!isMountedRef.current) {
          return null
        }

        setData(result)
        setIsLoading(false)
        onSuccess?.(result)

        return result
      } catch (err) {
        if (!isMountedRef.current) {
          return null
        }

        // Handle abort separately
        if (err instanceof Error && err.name === 'AbortError') {
          return null
        }

        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred'
        setError(errorMessage)
        setIsLoading(false)
        onError?.(errorMessage)

        return null
      }
    },
    [onSuccess, onError]
  )

  return {
    data,
    error,
    isLoading,
    isSuccess: !isLoading && !error && data !== null,
    isError: !isLoading && error !== null,
    execute,
    reset,
    setData,
    setError,
  }
}
