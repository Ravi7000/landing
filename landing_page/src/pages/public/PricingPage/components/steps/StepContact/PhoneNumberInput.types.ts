export interface PhoneNumberInputProps {
  countryCode: string
  hasError?: boolean
  id: string
  phone: string
  onBlur?: () => void
  onCountryCodeChange: (dialCode: string) => void
  onPhoneChange: (value: string) => void
}
