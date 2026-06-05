import type { FieldValues } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import { Checkbox } from '@/components/ui/checkbox'

import type { FormCheckboxProps } from './types'

export const FormCheckbox = <TForm extends FieldValues>({ control, name, ...rest }: FormCheckboxProps<TForm>): JSX.Element => (
  <Controller control={control} name={name} render={({ field: { value, ...fieldRest } }) => <Checkbox checked={value} {...fieldRest} {...rest} />} />
)
