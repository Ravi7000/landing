import { Lock } from 'lucide-react'
import React from 'react'

import { cn } from '@/utils/cn'

import { FormFieldLabel } from '../formFieldLabel'

import styles from './Input.module.scss'
import type { InputProps } from './types'

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, labelClassName, leftIcon, rightIcon, wrapperClassName = '', error, disabled, ...props }, ref) => {
    const wrapperClass = cn(styles.wrapper, wrapperClassName)
    const resolvedRightIcon = disabled ? <Lock className={styles.lockIcon} size={16} /> : rightIcon
    const inputClass = cn(styles.input, {
      [styles.hasLeftIcon]: !!leftIcon,
      [styles.hasRightIcon]: !!resolvedRightIcon,
      [styles.hasError]: !!error,
    })

    return (
      <div className={wrapperClass}>
        {label && <FormFieldLabel className={labelClassName}>{label}</FormFieldLabel>}

        <div className={styles.inputContainer}>
          {leftIcon && <div className={styles.leftIcon}>{leftIcon}</div>}

          <input className={inputClass} disabled={disabled} ref={ref} {...props} />

          {resolvedRightIcon && <div className={styles.rightIcon}>{resolvedRightIcon}</div>}
        </div>

        {error && <p className={styles.errorText}>{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
