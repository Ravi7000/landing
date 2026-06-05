import type { ButtonHTMLAttributes, ReactNode } from 'react'

/** Reuse the same variant wherever the design matches — avoid one-off variant names. */
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'dangerOutline'
  | 'outline'
  | 'outlineSuccess'
  | 'ghost'
  | 'tab'
  | 'iconCircle'
  | 'iconGhost'
  | 'success'
  | 'dark'
  | 'unstyled'
  | 'overlayPlay'
  | 'overlayClose'
  | 'mediaControl'
  | 'mediaControlDanger'
  | 'navArrow'
  | 'footerAction'

export interface ButtonTheme {
  wrapper?: string
  leftIcon?: string
  rightIcon?: string
}

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'default'
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  /** Only for variant="tab": active tab styling */
  active?: boolean
  /** Override Button styles — theme.wrapper is applied last and wins over defaults */
  theme?: ButtonTheme
}
