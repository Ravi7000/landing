import type { Control, FieldValues, Path } from 'react-hook-form'

import type { CheckboxProps } from '@/components/ui/checkbox'
import type { InputProps } from '@/components/ui/input'
import type { TextareaProps } from '@/components/ui/textarea'

export type FormInputProps<TForm extends FieldValues> = {
  control: Control<TForm>
  name: Path<TForm>
} & Omit<InputProps, 'value' | 'onChange' | 'onBlur' | 'name' | 'error'>

export type FormCheckboxProps<TForm extends FieldValues> = {
  control: Control<TForm>
  name: Path<TForm>
} & Omit<CheckboxProps, 'checked' | 'onChange' | 'onBlur' | 'name'>

export type FormTextareaProps<TForm extends FieldValues> = {
  control: Control<TForm>
  name: Path<TForm>
} & Omit<TextareaProps, 'value' | 'onChange' | 'onBlur' | 'name' | 'error'>
