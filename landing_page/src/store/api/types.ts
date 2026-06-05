export interface AxiosBaseQueryArgs<TData = unknown, TParams = unknown> {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  data?: TData
  params?: TParams
  withCredentials?: boolean
}
