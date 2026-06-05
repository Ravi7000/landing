import React from 'react'

import { cn } from '@/utils/cn'

import { FormFieldLabel } from '../formFieldLabel'

import styles from './Textarea.module.scss'
import type { TextareaProps } from './types'

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, labelClassName, wrapperClassName = '', error, ...props }, ref) => {
    const wrapperClass = cn(styles.wrapper, wrapperClassName)
    const textareaClass = cn(styles.textarea, {
      [styles.hasError]: !!error,
    })

    return (
      <div className={wrapperClass}>
        {label && <FormFieldLabel className={labelClassName}>{label}</FormFieldLabel>}

        <textarea className={textareaClass} ref={ref} rows={4} {...props} />

        {error && <p className={styles.errorText}>{error}</p>}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
