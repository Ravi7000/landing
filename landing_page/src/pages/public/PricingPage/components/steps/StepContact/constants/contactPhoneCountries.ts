import type { ContactPhoneCountry } from './contactPhoneCountries.types'

export type { ContactPhoneCountry } from './contactPhoneCountries.types'

export const FLAGS_BASE = '/assets/flags'

const phoneCountry = (code: string, dialCode: string, displayName: string, preferred = false): ContactPhoneCountry => ({
  code,
  dialCode,
  displayName,
  ...(preferred ? { preferred: true } : {}),
})

export const CONTACT_PHONE_COUNTRIES: ContactPhoneCountry[] = [
  phoneCountry('pl', '+48', 'Poland (Polska)', true),
  phoneCountry('ua', '+380', 'Ukraine (Україна)', true),
  phoneCountry('at', '+43', 'Austria (Österreich)'),
  phoneCountry('be', '+32', 'Belgium (België)'),
  phoneCountry('bg', '+359', 'Bulgaria (България)'),
  phoneCountry('hr', '+385', 'Croatia (Hrvatska)'),
  phoneCountry('cy', '+357', 'Cyprus (Κύπρος)'),
  phoneCountry('cz', '+420', 'Czech Republic (Česká republika)'),
  phoneCountry('dk', '+45', 'Denmark (Danmark)'),
  phoneCountry('ee', '+372', 'Estonia (Eesti)'),
  phoneCountry('fi', '+358', 'Finland (Suomi)'),
  phoneCountry('fr', '+33', 'France'),
  phoneCountry('de', '+49', 'Germany (Deutschland)'),
  phoneCountry('gr', '+30', 'Greece (Ελλάδα)'),
  phoneCountry('hu', '+36', 'Hungary (Magyarország)'),
  phoneCountry('is', '+354', 'Iceland (Ísland)'),
  phoneCountry('ie', '+353', 'Ireland'),
  phoneCountry('it', '+39', 'Italy (Italia)'),
  phoneCountry('lv', '+371', 'Latvia (Latvija)'),
  phoneCountry('li', '+423', 'Liechtenstein'),
  phoneCountry('lt', '+370', 'Lithuania (Lietuva)'),
  phoneCountry('lu', '+352', 'Luxembourg'),
  phoneCountry('mt', '+356', 'Malta'),
  phoneCountry('nl', '+31', 'Netherlands (Nederland)'),
  phoneCountry('no', '+47', 'Norway (Norge)'),
  phoneCountry('pt', '+351', 'Portugal'),
  phoneCountry('ro', '+40', 'Romania (România)'),
  phoneCountry('sk', '+421', 'Slovakia (Slovensko)'),
  phoneCountry('si', '+386', 'Slovenia (Slovenija)'),
  phoneCountry('es', '+34', 'Spain (España)'),
  phoneCountry('se', '+46', 'Sweden (Sverige)'),
  phoneCountry('gb', '+44', 'United Kingdom'),
]

export const CONTACT_PHONE_PREFERRED = CONTACT_PHONE_COUNTRIES.filter((country) => country.preferred === true)

export const CONTACT_PHONE_STANDARD = CONTACT_PHONE_COUNTRIES.filter((country) => country.preferred !== true)

export const DEFAULT_PHONE_COUNTRY_CODE = '+48'

export const getPhoneCountryByDialCode = (dialCode: string): ContactPhoneCountry =>
  CONTACT_PHONE_COUNTRIES.find((country) => country.dialCode === dialCode) ??
  CONTACT_PHONE_COUNTRIES.find((country) => country.dialCode === DEFAULT_PHONE_COUNTRY_CODE)!

export const getCountryFlagUrl = (code: string): string => `${FLAGS_BASE}/${code.toUpperCase()}.svg`

export const getCountryFlagFallbackUrl = (code: string): string => `https://flagcdn.com/w40/${code.toLowerCase()}.png`

export const filterPhoneCountries = (query: string): { preferred: ContactPhoneCountry[]; standard: ContactPhoneCountry[] } => {
  const normalized = query.trim().toLowerCase()

  if (normalized === '') {
    return { preferred: CONTACT_PHONE_PREFERRED, standard: CONTACT_PHONE_STANDARD }
  }

  const matches = (country: ContactPhoneCountry): boolean => {
    const haystack = `${country.displayName} ${country.dialCode} ${country.code}`.toLowerCase()

    return haystack.includes(normalized)
  }

  return {
    preferred: CONTACT_PHONE_PREFERRED.filter(matches),
    standard: CONTACT_PHONE_STANDARD.filter(matches),
  }
}
