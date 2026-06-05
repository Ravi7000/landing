import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { filterPhoneCountries, getPhoneCountryByDialCode } from './constants/contactPhoneCountries'
import type { ContactPhoneCountry } from './constants/contactPhoneCountries.types'
import { CountryFlag } from './CountryFlag'
import type { PhoneNumberInputProps } from './PhoneNumberInput.types'
import styles from './StepContact.module.scss'

const formatPhoneDigits = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 15)

  if (digits.length <= 2) {
    return digits
  }

  if (digits.length <= 5) {
    return `${digits.slice(0, 2)} ${digits.slice(2)}`
  }

  if (digits.length <= 7) {
    return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`
  }

  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`
}

const PhoneCountryOption = ({
  country,
  isSelected,
  onSelect,
}: {
  country: ContactPhoneCountry
  isSelected: boolean
  onSelect: () => void
}): JSX.Element => (
  <li role="option">
    <button
      aria-selected={isSelected}
      className={clsx(styles.phoneCodeOption, isSelected && styles.phoneCodeOptionSelected)}
      type="button"
      onClick={onSelect}
    >
      <CountryFlag className={styles.phoneCodeFlag} code={country.code} />
      <span className={styles.phoneCodeOptionName}>{country.displayName}</span>
      <span className={styles.phoneCodeOptionDial}>{country.dialCode}</span>
    </button>
  </li>
)

export const PhoneNumberInput = ({
  countryCode,
  hasError = false,
  id,
  phone,
  onBlur,
  onCountryCodeChange,
  onPhoneChange,
}: PhoneNumberInputProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const wrapperRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const selectedCountry = getPhoneCountryByDialCode(countryCode)
  const { preferred, standard } = filterPhoneCountries(searchQuery)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (wrapperRef.current !== null && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen) {
      searchRef.current?.focus()
    } else {
      setSearchQuery('')
    }
  }, [isOpen])

  const selectCountry = (dialCode: string): void => {
    onCountryCodeChange(dialCode)
    setIsOpen(false)
    setSearchQuery('')
  }

  return (
    <div className={styles.phoneInputOuter} ref={wrapperRef}>
      <div className={clsx(styles.phoneInputRow, hasError && styles.phoneInputRowError)}>
        <div className={styles.phoneCodeWrap}>
          <button
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            className={styles.phoneCodeBtn}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <CountryFlag className={styles.phoneCodeFlag} code={selectedCountry.code} />
            <span className={styles.phoneCodeDial}>{selectedCountry.dialCode}</span>
            <ChevronDown aria-hidden className={clsx(styles.phoneCodeChevron, isOpen && styles.phoneCodeChevronOpen)} size={14} />
          </button>
        </div>

        <input
          aria-required
          autoComplete="tel-national"
          className={styles.phoneNumberInput}
          id={id}
          inputMode="tel"
          placeholder="12 122 12 21"
          type="tel"
          value={phone}
          onBlur={onBlur}
          onChange={(event) => onPhoneChange(formatPhoneDigits(event.target.value))}
        />
      </div>

      {isOpen && (
        <div className={styles.phoneCodeDropdownPanel}>
          <div className={styles.phoneCodeSearchWrap}>
            <input
              autoComplete="off"
              className={styles.phoneCodeSearch}
              id="country-search-box"
              placeholder="Search Country"
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>
          <ul className={styles.phoneCodeDropdown} role="listbox">
            {preferred.map((country) => (
              <PhoneCountryOption
                country={country}
                isSelected={country.dialCode === countryCode}
                key={`preferred-${country.code}`}
                onSelect={() => selectCountry(country.dialCode)}
              />
            ))}
            {preferred.length > 0 && standard.length > 0 && <li aria-hidden className={styles.phoneCodeDivider} />}
            {standard.map((country) => (
              <PhoneCountryOption
                country={country}
                isSelected={country.dialCode === countryCode}
                key={country.code}
                onSelect={() => selectCountry(country.dialCode)}
              />
            ))}
            {preferred.length === 0 && standard.length === 0 && <li className={styles.phoneCodeEmpty}>No countries found</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
