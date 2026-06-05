import clsx from 'clsx'

import styles from './StatusDisplay.module.scss'
import type { StatusDisplayProps } from './StatusDisplay.types'

/**
 * A reusable component for displaying consistent loading, error, empty, and success states
 * Eliminates the duplicate patterns found across the pricing components
 */
export const StatusDisplay = ({
  status,
  loadingMessage = 'Loading...',
  errorMessage = 'Something went wrong',
  emptyMessage = 'No data available',
  children,
  className,
  minimal = false,
  centered = true,
  onRetry,
  retryText = 'Try again',
}: StatusDisplayProps): JSX.Element => {
  const containerClass = clsx(styles.container, centered && styles.centered, minimal && styles.minimal, className)

  if (status === 'loading') {
    return (
      <div className={containerClass}>
        <div className={styles.loading}>
          <span className={styles.loadingSpinner} />
          <span className={styles.loadingText}>{loadingMessage}</span>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    const message = typeof errorMessage === 'string' ? errorMessage : errorMessage

    return (
      <div className={containerClass}>
        <div className={styles.error}>
          <div className={styles.errorIcon}>⚠️</div>
          <div className={styles.errorText}>{message}</div>
          {onRetry && (
            <button className={styles.retryButton} type="button" onClick={onRetry}>
              {retryText}
            </button>
          )}
        </div>
      </div>
    )
  }

  if (status === 'empty') {
    return (
      <div className={containerClass}>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📭</div>
          <div className={styles.emptyText}>{emptyMessage}</div>
        </div>
      </div>
    )
  }

  // Success state - render children
  return <>{children}</>
}
