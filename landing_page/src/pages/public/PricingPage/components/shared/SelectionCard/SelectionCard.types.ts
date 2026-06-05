import type { ReactNode } from 'react'

export interface SelectionCardProps {
  isSelected: boolean
  isDisabled?: boolean
  onSelect?: () => void
  topBadge?: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
}
