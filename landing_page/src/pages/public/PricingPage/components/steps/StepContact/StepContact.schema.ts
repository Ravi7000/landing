import { z } from 'zod'

import { DEFAULT_PHONE_COUNTRY_CODE } from './constants/contactPhoneCountries'

export const contactFormSchema = z.object({
  firstName: z.string().trim().min(1, 'Please enter your first name'),
  lastName: z.string().trim().min(1, 'Please enter your last name'),
  email: z.string().trim().min(1, 'Please enter your email address').email('Please enter your valid email address'),
  dateOfBirth: z
    .string()
    .trim()
    .min(1, 'Please enter your date of birth')
    .refine((val) => /^\d{2}\/\d{2}\/\d{2}$/.test(val), {
      message: 'Please enter a valid date (DD/MM/YY)',
    }),
  phoneCountryCode: z.string().min(1),
  phone: z.string().trim().min(1, 'Please enter your phone number'),
  preferredLanguage: z.string().min(1, 'Please select your preferred language'),
  countryToSpecify: z.string(),
  address: z.string().trim().min(1, 'Please enter your address'),
  message: z.string().optional(),
})

export const contactFormDefaultValues = {
  phoneCountryCode: DEFAULT_PHONE_COUNTRY_CODE,
  preferredLanguage: 'en',
  countryToSpecify: '',
} as const
