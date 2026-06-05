import { useCallback, useEffect, useRef, useState } from 'react'

import type { AsyncDataState, UseAsyncDataOptions } from './useAsyncData.types'

export type { AsyncDataState, UseAsyncDataOptions } from './useAsyncData.types'

/**
 * Generic hook that runs an async fetcher and guards against stale updates with
 * an internal `cancelled` flag that is set on cleanup.
 *
 * Usage:
 * ```ts
 * const { data, isLoading, error } = useAsyncData(
 *   () => fetchSomething(id),
 *   [id],
 *   { enabled: id !== null }
 * )
 * ```
 */
export function useAsyncData<T>(
  fetcher: () => Promise<T>,
  deps: React.DependencyList,
  options: UseAsyncDataOptions = {}
): AsyncDataState<T> & { refetch: () => void } {
  const { enabled = true } = options

  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)

  // Keep fetcher stable in ref so it doesn't need to be a dep
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const refetch = useCallback(() => {
    setNonce((n) => n + 1)
  }, [])

  useEffect(() => {
    if (!enabled) {
      setData(null)
      setError(null)
      setIsLoading(false)

      return
    }

    let cancelled = false

    const run = async (): Promise<void> => {
      setIsLoading(true)
      setError(null)

      try {
        const result = await fetcherRef.current()

        if (!cancelled) {
          setData(result)
        }
      } catch {
        if (!cancelled) {
          setData(null)
          setError('fetch_failed')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void run()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, nonce, ...deps])

  return { data, isLoading, error, refetch }
}
