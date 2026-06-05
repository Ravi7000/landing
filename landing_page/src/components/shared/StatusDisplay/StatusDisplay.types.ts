import type { ReactNode } from 'react'

export interface StatusDisplayProps {
  /** Current state of the data */
  status: 'loading' | 'error' | 'empty' | 'success'

  /** Loading message (default: "Loading...") */
  loadingMessage?: ReactNode

  /** Error message or error object */
  errorMessage?: ReactNode | string | null

  /** Empty state message (default: "No data available") */
  emptyMessage?: ReactNode

  /** Custom content to show when status is 'success' */
  children?: ReactNode

  /** Additional CSS class for the container */
  className?: string

  /** If true, renders a minimal version */
  minimal?: boolean

  /** If true, centers the content */
  centered?: boolean

  /** Callback for retry action (only shown in error state) */
  onRetry?: () => void

  /** Retry button text (default: "Try again") */
  retryText?: string
}
