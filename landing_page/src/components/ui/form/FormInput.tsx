import type { FieldValues } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import { Input } from '@/components/ui/input'

import type { FormInputProps } from './types'

export const FormInput = <TForm extends FieldValues>({ control, name, ...rest }: FormInputProps<TForm>): JSX.Element => (
  <Controller control={control} name={name} render={({ field, fieldState }) => <Input {...field} {...rest} error={fieldState.error?.message} />} />
)
