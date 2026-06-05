import { stripNonDigits } from '@/utils/stripNonDigits'

/** Builds full phone string for availability API and checkout (e.g. +48121122121). */
export const formatContactPhoneForAvailability = (phoneCountryCode: string, phone: string): string => {
  const digits = stripNonDigits(phone)

  if (digits === '') {
    return ''
  }

  const code = phoneCountryCode.trim() || '+48'

  return `${code}${digits}`
}

/** Parses stored checkout phone JSON or legacy string into form fields. */
export const parseContactPhoneFromStorage = (raw: string | null | undefined): { phoneCountryCode: string; phone: string } => {
  if (raw === null || raw === undefined || raw.trim() === '') {
    return { phoneCountryCode: '+48', phone: '' }
  }

  const trimmed = raw.trim()

  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as { code?: string; number?: string }

      if (typeof parsed.code === 'string' && typeof parsed.number === 'string') {
        return { phoneCountryCode: parsed.code, phone: parsed.number }
      }
    } catch {
      // fall through
    }
  }

  const match = /^(\+\d{1,4})\s*(.*)$/.exec(trimmed)

  if (match !== null) {
    return { phoneCountryCode: match[1], phone: stripNonDigits(match[2]) }
  }

  return { phoneCountryCode: '+48', phone: stripNonDigits(trimmed) }
}
