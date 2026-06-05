export interface AsyncDataState<T> {
  data: T | null
  isLoading: boolean
  error: string | null
}

export interface UseAsyncDataOptions {
  /** Skip the fetch entirely (e.g. missing required params). Resets state when false → true. */
  enabled?: boolean
}
