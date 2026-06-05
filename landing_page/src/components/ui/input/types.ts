import type { InputHTMLAttributes, ReactNode } from 'react'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label?: string
  labelClassName?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  wrapperClassName?: string
  error?: string
}
