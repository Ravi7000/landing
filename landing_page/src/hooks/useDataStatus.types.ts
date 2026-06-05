export interface UseDataStatusParams {
  isLoading: boolean
  error: string | null
  data: unknown[] | null
  hasData?: boolean
}

export interface UseDataStatusReturn {
  status: 'loading' | 'error' | 'empty' | 'success'
  hasData: boolean
  shouldShowContent: boolean
}
