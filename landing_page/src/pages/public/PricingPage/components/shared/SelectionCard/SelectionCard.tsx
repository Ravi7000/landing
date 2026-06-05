import { cn } from '@/utils/cn'

import styles from './SelectionCard.module.scss'
import type { SelectionCardProps } from './SelectionCard.types'

export const SelectionCard = ({
  isSelected,
  isDisabled = false,
  onSelect,
  topBadge,
  footer,
  children,
  className,
}: SelectionCardProps): JSX.Element => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (!isDisabled && onSelect !== undefined && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      onSelect()
    }
  }

  return (
    <div
      className={cn(
        styles.card,
        {
          [styles.cardSelected]: isSelected,
          [styles.cardDisabled]: isDisabled,
        },
        className
      )}
      role={isDisabled ? undefined : 'button'}
      tabIndex={isDisabled ? -1 : 0}
      onClick={() => !isDisabled && onSelect?.()}
      onKeyDown={handleKeyDown}
    >
      {topBadge}

      {isSelected && (
        <span className={styles.selectedCheck}>
          <img aria-hidden alt="" className={styles.selectedCheckIcon} src="/assets/pricing/right.svg" />
        </span>
      )}

      {children}

      {footer !== undefined && <div className={styles.cardFooter}>{footer}</div>}
    </div>
  )
}
