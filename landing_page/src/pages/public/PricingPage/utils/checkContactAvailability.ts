import { checkSubscriptionAvailability } from '@/api/services/subscription'

import type { ContactAvailabilityResult } from './checkContactAvailability.types'
import { formatContactPhoneForAvailability } from './formatContactPhoneForAvailability'

const EMAIL_EXISTS_MESSAGE = 'This email is already registered'
const PHONE_EXISTS_MESSAGE = 'This phone number is already registered'

export { EMAIL_EXISTS_MESSAGE, PHONE_EXISTS_MESSAGE }

export const checkContactAvailability = async (email: string, phoneCountryCode: string, phone: string): Promise<ContactAvailabilityResult> => {
  const normalizedEmail = email.trim()
  const normalizedPhone = formatContactPhoneForAvailability(phoneCountryCode, phone)

  const response = await checkSubscriptionAvailability({
    email: normalizedEmail,
    phone: normalizedPhone,
  })

  const emailTaken = response.data.email.available === false
  const phoneTaken = response.data.phone.available === false

  return {
    ok: !emailTaken && !phoneTaken,
    emailTaken,
    phoneTaken,
  }
}
