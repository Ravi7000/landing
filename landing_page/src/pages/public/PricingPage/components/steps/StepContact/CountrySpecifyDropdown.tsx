import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'

import { useClickOutside } from '@/hooks'

import { COUNTRIES_TO_SPECIFY, getCountryToSpecifyLabel } from './constants/countriesToSpecify'
import type { CountrySpecifyDropdownProps } from './CountrySpecifyDropdown.types'
import styles from './StepContact.module.scss'

export const CountrySpecifyDropdown = ({ hasError = false, id, onChange, value }: CountrySpecifyDropdownProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const selectedLabel = getCountryToSpecifyLabel(value)

  // Use custom hook instead of manual useEffect
  useClickOutside(wrapperRef, () => setIsOpen(false))

  return (
    <div className={styles.countrySpecifyWrap} ref={wrapperRef}>
      <button
        aria-controls={`${id}-listbox`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={clsx(styles.countrySpecifyTrigger, hasError && styles.inputError)}
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={clsx(styles.countrySpecifyValue, value === '' && styles.countrySpecifyPlaceholder)}>{selectedLabel}</span>
        <ChevronDown aria-hidden className={clsx(styles.countrySpecifyChevron, isOpen && styles.countrySpecifyChevronOpen)} size={16} />
      </button>

      {isOpen && (
        <div className={styles.countrySpecifyDropdown} id={`${id}-listbox`} role="listbox">
          <button
            className={clsx(styles.countrySpecifyOption, value === '' && styles.countrySpecifyOptionSelected)}
            role="option"
            type="button"
            onClick={() => {
              onChange('')
              setIsOpen(false)
            }}
          >
            Select country
          </button>
          {COUNTRIES_TO_SPECIFY.map((country) => (
            <button
              aria-selected={country.code === value}
              className={clsx(styles.countrySpecifyOption, country.code === value && styles.countrySpecifyOptionSelected)}
              key={country.code}
              role="option"
              type="button"
              onClick={() => {
                onChange(country.code)
                setIsOpen(false)
              }}
            >
              {country.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
