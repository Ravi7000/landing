import React from 'react'

import { cn } from '@/utils/cn'

import styles from './Button.module.scss'
import type { ButtonProps } from './types'

const variantStyleMap: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  danger: styles.danger,
  dangerOutline: styles.dangerOutline,
  outline: styles.variantOutline,
  outlineSuccess: styles.outlineSuccess,
  ghost: styles.ghost,
  tab: styles.tab,
  iconCircle: styles.iconCircle,
  iconGhost: styles.iconGhost,
  success: styles.success,
  dark: styles.dark,
  unstyled: styles.unstyled,
  overlayPlay: styles.overlayPlay,
  overlayClose: styles.overlayClose,
  mediaControl: styles.mediaControl,
  mediaControlDanger: styles.mediaControlDanger,
  navArrow: styles.navArrow,
  footerAction: styles.footerAction,
}

const iconCircleSizeMap: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: styles.iconCircleSm,
  md: styles.iconCircleMd,
  default: styles.iconCircleDefault,
}

const mediaControlSizeMap: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: styles.mediaControlSm,
  md: styles.mediaControlMd,
  default: styles.mediaControlDefault,
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'default',
      type = 'button',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      active = false,
      theme = {
        wrapper: '',
        leftIcon: '',
        rightIcon: '',
      },
      ...props
    },
    ref
  ) => {
    const isTab = variant === 'tab'
    const isIconCircle = variant === 'iconCircle'
    const isMediaControl = variant === 'mediaControl' || variant === 'mediaControlDanger'

    const sizeClass = isIconCircle ? iconCircleSizeMap[size] : isMediaControl ? mediaControlSizeMap[size] : ''

    const tabActiveStyle = isTab && active ? styles.tabActive : isTab ? styles.tabInactive : ''

    const buttonClass = cn(styles.wrapper, variantStyleMap[variant], tabActiveStyle, sizeClass, theme.wrapper)
    const leftIconClass = cn(styles.leftIcon, theme.leftIcon)
    const rightIconClass = cn(styles.rightIcon, theme.rightIcon)

    return (
      <button className={buttonClass} disabled={disabled || isLoading} ref={ref} type={type} {...props}>
        {isLoading ? (
          <div className={styles.spinner} />
        ) : (
          <>
            {leftIcon && <span className={leftIconClass}>{leftIcon}</span>}

            {children}

            {rightIcon && <span className={rightIconClass}>{rightIcon}</span>}
          </>
        )}

        {isTab && active && <div aria-hidden className={styles.tabIndicator} />}
      </button>
    )
  }
)

Button.displayName = 'Button'
