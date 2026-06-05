import { useState } from 'react'

import { getCountryFlagFallbackUrl, getCountryFlagUrl } from './constants/contactPhoneCountries'
import type { CountryFlagProps } from './CountryFlag.types'

export const CountryFlag = ({ className, code }: CountryFlagProps): JSX.Element => {
  const [src, setSrc] = useState(() => getCountryFlagUrl(code))

  return <img alt="" className={className} height={18} loading="lazy" src={src} width={18} onError={() => setSrc(getCountryFlagFallbackUrl(code))} />
}
