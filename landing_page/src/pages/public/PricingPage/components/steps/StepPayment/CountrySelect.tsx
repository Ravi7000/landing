import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { COUNTRIES, getCountryFlagUrl } from './constants/countries'
import type { CountrySelectProps } from './CountrySelect.types'
import styles from './StepPayment.module.scss'

export const CountrySelect = ({ id, value, onChange }: CountrySelectProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const selectedCountry = COUNTRIES.find((country) => country.code === value) ?? COUNTRIES.find((c) => c.code === 'us')!

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (wrapperRef.current !== null && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (code: string): void => {
    onChange(code)
    setIsOpen(false)
  }

  return (
    <div className={styles.countrySelectWrap} ref={wrapperRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={styles.countrySelectTrigger}
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <img alt="" className={styles.countryFlag} height={24} src={getCountryFlagUrl(selectedCountry.code)} width={24} />
        <span className={styles.countryName}>{selectedCountry.name}</span>
        <ChevronDown aria-hidden className={clsx(styles.countryChevron, isOpen && styles.countryChevronOpen)} size={16} />
      </button>

      {isOpen && (
        <ul aria-labelledby={id} className={styles.countryDropdown} role="listbox">
          {COUNTRIES.map((country) => (
            <li key={country.code} role="option">
              <button
                aria-selected={country.code === value}
                className={clsx(styles.countryOption, country.code === value && styles.countryOptionSelected)}
                type="button"
                onClick={() => handleSelect(country.code)}
              >
                <img alt="" className={styles.countryFlag} height={24} loading="lazy" src={getCountryFlagUrl(country.code)} width={24} />
                <span className={styles.countryName}>{country.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
