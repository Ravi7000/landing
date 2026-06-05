import type { InputHTMLAttributes, ReactNode } from 'react'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Optional label (string or ReactNode) shown next to the checkbox */
  label?: ReactNode
  wrapperClassName?: string
  labelClassName?: string
}
