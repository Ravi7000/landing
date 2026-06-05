import { Check } from 'lucide-react'
import React from 'react'

import { cn } from '@/utils/cn'

import styles from './Checkbox.module.scss'
import type { CheckboxProps } from './types'

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked, onChange, disabled, label, wrapperClassName = '', labelClassName = '', id, ...props }, ref) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId

    const wrapperClass = cn(styles.wrapper, styles.checkboxWrapper, wrapperClassName)
    const checkIconClass = cn(styles.checkIcon, checked ? styles.checkIconVisible : styles.checkIconHidden)
    const labelTextClass = cn(styles.labelText, labelClassName)

    return (
      <label className={wrapperClass} htmlFor={inputId}>
        <input checked={checked} className={styles.input} disabled={disabled} id={inputId} ref={ref} type="checkbox" onChange={onChange} {...props} />

        <div aria-hidden className={styles.box}>
          <Check className={checkIconClass} size={14} strokeWidth={3} />
        </div>

        {label != null && <span className={labelTextClass}>{label}</span>}
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'
