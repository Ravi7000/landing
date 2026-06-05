/**
 * Configured dayjs instance with relativeTime plugin and locale registration.
 * Use `initDayjsLocaleSync(i18n)` once in app bootstrap to keep dayjs locale
 * synchronized with the active i18next language.
 */
import dayjs from 'dayjs'
import 'dayjs/locale/de'
import 'dayjs/locale/en'
import 'dayjs/locale/es'
import 'dayjs/locale/pl'
import relativeTime from 'dayjs/plugin/relativeTime'
import type { i18n as I18nInstance } from 'i18next'

dayjs.extend(relativeTime)

const SUPPORTED_LOCALES = ['en', 'de', 'pl', 'es'] as const

const resolveLocale = (language: string | undefined): string => {
  if (!language) {
    return 'en'
  }
  const normalized = language.toLowerCase().split('-')[0]

  return SUPPORTED_LOCALES.includes(normalized as (typeof SUPPORTED_LOCALES)[number]) ? normalized : 'en'
}

export const initDayjsLocaleSync = (i18n: I18nInstance): void => {
  dayjs.locale(resolveLocale(i18n.language))
  i18n.on('languageChanged', (lng) => {
    dayjs.locale(resolveLocale(lng))
  })
}

export { dayjs }
