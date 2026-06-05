import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

import { FLAGS_BASE, LANGS } from './constants'
import styles from './HeaderLangSwitch.module.scss'

export const HeaderLangSwitch = (): JSX.Element => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [selectedLang, setSelectedLang] = useState(LANGS[0])
  const wrapperRef = useRef<HTMLDivElement>(null)
  const listboxId = useId()

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent): void => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <Button
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={t('common.LANGUAGE_SELECTOR')}
        rightIcon={<ChevronDown className={cn(styles.caret, { [styles.caretOpen]: isOpen })} size={14} />}
        theme={{ wrapper: styles.button, rightIcon: styles.caretWrapper }}
        variant="unstyled"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={styles.flag}>
          <img alt="" className={styles.flagImage} src={`${FLAGS_BASE}/${selectedLang.flagFile}`} />
        </span>

        <span>{selectedLang.label}</span>
      </Button>

      {isOpen && (
        <ul className={styles.dropdown} id={listboxId} role="menu">
          {LANGS.filter((lang) => lang.code !== selectedLang.code).map((lang) => (
            <li key={lang.code}>
              <button
                className={styles.option}
                role="menuitem"
                type="button"
                onClick={() => {
                  setSelectedLang(lang)
                  setIsOpen(false)
                }}
              >
                <span className={styles.flag}>
                  <img alt="" className={styles.flagImage} src={`${FLAGS_BASE}/${lang.flagFile}`} />
                </span>

                <span>{lang.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
