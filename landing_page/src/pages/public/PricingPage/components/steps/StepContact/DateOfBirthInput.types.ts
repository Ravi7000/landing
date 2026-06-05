export interface DateOfBirthInputProps {
  id: string
  value: string
  hasError?: boolean
  onChange: (value: string) => void
  onBlur: () => void
}
