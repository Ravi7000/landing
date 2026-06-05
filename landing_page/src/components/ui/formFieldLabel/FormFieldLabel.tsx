import { cn } from '@/utils/cn'

import styles from './FormFieldLabel.module.scss'
import type { FormFieldLabelProps } from './types'

export const FormFieldLabel = ({ children, htmlFor, className = '' }: FormFieldLabelProps): JSX.Element => {
  const labelClass = cn(styles.wrapper, styles.label, className)

  return (
    <label className={labelClass} htmlFor={htmlFor}>
      {children}
    </label>
  )
}
