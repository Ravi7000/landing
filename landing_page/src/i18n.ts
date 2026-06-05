import i18n from 'i18next'
import HttpBackend from 'i18next-http-backend'
import { initReactI18next } from 'react-i18next'

import { initDayjsLocaleSync } from '@/utils/dayjs'
const savedLanguage = localStorage.getItem('language') || 'en'

// Only these four languages; each has same keys as en.json
const supportedLngs = ['en', 'de', 'pl', 'es'] as const

void i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    lng: supportedLngs.includes(savedLanguage as (typeof supportedLngs)[number]) ? savedLanguage : 'en',
    fallbackLng: 'en',
    supportedLngs: [...supportedLngs],

    backend: {
      loadPath: '/assets/i18n/{{lng}}.json',
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  })

initDayjsLocaleSync(i18n)

export default i18n
