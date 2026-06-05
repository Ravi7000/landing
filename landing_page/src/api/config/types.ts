import 'axios'

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    _retry?: boolean
  }
}

export interface QueueEntry {
  resolve: (token: string) => void
  reject: (error: unknown) => void
}
