import type { FieldValues } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import { Textarea } from '@/components/ui/textarea'

import type { FormTextareaProps } from './types'

export const FormTextarea = <TForm extends FieldValues>({ control, name, ...rest }: FormTextareaProps<TForm>): JSX.Element => (
  <Controller control={control} name={name} render={({ field, fieldState }) => <Textarea {...field} {...rest} error={fieldState.error?.message} />} />
)
