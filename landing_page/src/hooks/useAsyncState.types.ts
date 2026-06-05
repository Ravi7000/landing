export interface UseAsyncStateOptions<T> {
  initialData?: T
  autoFetch?: boolean
  onSuccess?: (data: T) => void
  onError?: (error: string) => void
}

export interface UseAsyncStateReturn<T> {
  data: T | null
  error: string | null
  isLoading: boolean
  isSuccess: boolean
  isError: boolean
  execute: (fn: () => Promise<T>, options?: { resetError?: boolean }) => Promise<T | null>
  reset: () => void
  setData: React.Dispatch<React.SetStateAction<T | null>>
  setError: React.Dispatch<React.SetStateAction<string | null>>
}
